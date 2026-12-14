# Court motion packets

This local toolset converts the high-resolution Astra World surfaces into independently decodable chunks for the phone viewer. It uses Node.js standard libraries and the first ten players of all 700 existing world/frames-hq files. No image, referee or audio data is in the motion stream.

## Build and check

Run in this directory.

```sh
node train.cjs
node pack.cjs
node verify.cjs
```

Training deterministically samples every seventh frame to derive two team colour palettes and the 8-entry subcell table for each 8-corner occupancy case. The saved codebook.bin allows packing without retraining. For a specific chunk, `MOTION_OUT=/tmp/packet-test node pack.cjs 17 18` writes only chunk 17 into a scratch directory. The three optional positional arguments are the first chunk, exclusive end and stride.

The verification pass decompresses every public packet with the same JS as the viewer. It checks the XYZ player origins, cell count, ordering, surface crossing connectivity and placeholder visibility flags against source data. It measures position and colour error against Astra World's surface data. The result in quality.json measures encoding error, independent of the accuracy of the underlying reconstruction. Decoding times vary with browser, CPU and system load.

## Browser integration

Concatenate unpack.js into a worker or the viewer. For frame n from 0 to 699, request motion/{floor(n/10)}.bin and pass the response ArrayBuffer or Uint8Array to `await unpackMotion(bytes)`. The result is an array of ten frame Uint8Arrays in playback order. Send the entry at index n modulo 10 to the existing volumes decoder with the original 19.5 mm lattice spacing. Each packet covers 400 ms at 25 frames per second. Transfer the individual frame buffers from a worker and evict old packets to keep the memory footprint low. The 70 packets total 97,569,729 bytes.

The player origins, lengths and ordering match the high-resolution calibration. Each vertex starts with all twelve visibility bits set. Photographic reprojection needs the actual camera occlusion data from the companion detail path. The two separately enhanced moments use their own fitted meshes and textures.

## Packet layout

Each packet is gzip-compressed. The uncompressed header has ASCII signature AMC1, then 2048 little-endian 16-bit subcell representatives and 256 RGB565 colours. Each frame starts with its decoded byte length as a 32-bit little-endian integer. For each player, 12 origin bytes and a 16-bit vertex count are followed by a 16-bit crossing-stream length, X interval stream, one subcell label per vertex, then one colour index per vertex.

Crossings record the delta in scan-line number as a variable-length integer followed by the left and right X boundary cells. Decoder lanes reconstruct binary occupancy from those intervals. Mixed 8-corner occupancy reproduces the original sorted boundary cells and directed crossings. The cell class selects a small subcell dictionary, reducing the residual needed to locate each vertex. Both the scan conversion and the full round trip are checked against the originals.

## Playback reader

Run `node worker.cjs` to regenerate the standalone ../site/worker.js after edits to unpack.js. Concatenate unpack.js and reader.js into the main viewer bundle. Create one reader with `const motion = createMotion()`. `motion.get(n)` is synchronous and returns a cached Uint8Array or undefined. `await motion.load(n)` returns the exact frame, fetching the packet on demand. During forward playback call `motion.warm(n)` to prefetch the next two packets. All three methods accept integer frame indices from 0 through 699.

Decoding normally runs in a dedicated worker. The page retries locally if worker creation, messaging or decoding fails. The same browser-native DecompressionStream API is required on the fallback path. The cache retains up to four packets and at most three simultaneous requests. Obsolete speculative requests are cancelled on distant seeks. A failed direct request rejects so the UI can offer a retry.

Run `node browser-test.cjs` with Playwright, Chrome, WebKit and esbuild available under ASTRA_MODULES or the project default. This uses a temporary loopback HTTP server, checks the bundled reader with and without workers and validates seek, prefetch, cache eviction and retry behaviour.
