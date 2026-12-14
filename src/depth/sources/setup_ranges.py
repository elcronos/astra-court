"""One-time bootstrap in any empty scratch directory, before many.py or fetch.py.

    python3 setup_ranges.py long360
    python3 convert.py                 # requires scipy and numpy
    python3 many.py 0 3 6 9 12 15 18 21 24 27 30 33
    python3 setup_ranges.py dg
    python3 fetch.py dg

The ZIP output is a sparse scratch file. It only contains the central directory,
plus Long360's distorted COLMAP poses. Use many.py to download full video files.
"""
from pathlib import Path
import os
import re
import subprocess
import sys
import zipfile


def get_range(url, spec, limit, path):
    return subprocess.check_output([
        'curl', '-fsSL', '--retry', '3', '--max-filesize', str(limit),
        '-D', '-', '-r', spec, '-o', str(path), url,
    ])


def bootstrap(label):
    url = f'https://huggingface.co/datasets/BestWJH/VRU_Basketball/resolve/main/Basketball_{label}.zip'
    archive = Path(label + '.sparse')
    if not archive.exists():
        tail = Path(label + '.tail')
        headers = get_range(url, '-65000', 65000, tail)
        start, end, size = map(int, re.findall(rb'content-range: bytes (\d+)-(\d+)/(\d+)', headers, re.I)[-1])
        assert end + 1 == size == start + tail.stat().st_size
        with archive.open('xb') as out:
            out.seek(start)
            out.write(tail.read_bytes())
    with zipfile.ZipFile(archive) as z:
        print('Found', sum(f.filename.endswith('.mp4') for f in z.infolist()), 'MP4 tracks')
        if label != 'long360':
            return
        names = ('cameras.bin', 'images.bin')
        members = [z.getinfo('long360/frame000000/distorted/sparse/0/' + name) for name in names]
        start = min(f.header_offset for f in members)
        end = max(f.header_offset + f.compress_size + 1024 for f in members)
    if not all(Path(name).exists() for name in names):
        part = Path('calibration.tmp')
        get_range(url, f'{start}-{end-1}', end-start, part)
        assert part.stat().st_size == end - start
        with archive.open('r+b') as out:
            out.seek(start)
            out.write(part.read_bytes())
        part.unlink()
    with zipfile.ZipFile(archive) as z:
        for name, member in zip(names, members):
            path = Path(name)
            if not path.exists():
                path.write_bytes(z.read(member))
            assert zipfile.crc32(path.read_bytes()) == member.CRC
            print('Verified', path)


if __name__ == '__main__':
    os.chdir(Path(__file__).parent)
    if sys.argv[1:] not in (['long360'], ['dg']):
        sys.exit(__doc__)
    bootstrap(sys.argv[1])
