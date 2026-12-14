Astra World    /    White #9    /    Guided player segmentation

Frame 170 corresponds to 6.80 seconds. Frame 475 corresponds to 19.00 seconds.
Each mask uses the registered, uncropped 160 × 384 player window in Astra World
or the 320 × 768 window in the 2× texture atlas. The 4K video uses different
coordinates. Images in the mask inspector skip the top 96 native rows.

White marks visible parts of White #9. Black suppresses background, the ball
and other people. Grey edges are soft coverage estimates. Each timestamp
has 11 active views and a black placeholder for one excluded camera.
The estimates can miss extremities and include stray pixels in crowded views.

Generated using SAM 2.1, YOLO11 instance segmentation, projection of the player
track and manual guidance around overlaps and feet. These are fitted masks,
not independent human annotations. The player geometry in this study also
uses triangulated corrections at selected limb landmarks.

Derived from AVS-VRU Basketball, Long360, Wu et al.
https://huggingface.co/datasets/BestWJH/VRU_Basketball
CC BY 4.0    https://creativecommons.org/licenses/by/4.0/
