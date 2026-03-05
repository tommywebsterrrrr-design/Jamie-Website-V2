import os
import subprocess
from pathlib import Path

# Paths
DOWNLOADS_DIR = Path("./downloads")
VIDEOS_DIR = Path("./public/videos")
THUMBNAILS_DIR = Path("./public/thumbnails")

def ensure_dirs():
    VIDEOS_DIR.mkdir(parents=True, exist_ok=True)
    THUMBNAILS_DIR.mkdir(parents=True, exist_ok=True)

def process_video(mp4_path):
    filename = mp4_path.name
    basename = mp4_path.stem
    
    output_webm = VIDEOS_DIR / f"{basename}.webm"
    output_jpg = THUMBNAILS_DIR / f"{basename}.jpg"
    
    print(f"Processing: {filename}")
    
    # Generate 5-second webm preview
    # -y to overwrite, -t 5 for duration, -an to strip audio
    # -c:v libvpx-vp9 for high compression/quality, -b:v 1M to target 1 megabit/s, -vf scale=-1:720 for 720p height
    webm_cmd = [
        "ffmpeg", "-y", "-i", str(mp4_path),
        "-t", "5",       # 5 seconds
        "-an",           # No audio
        "-c:v", "libvpx-vp9",
        "-crf", "30",    # Constant Rate Factor (lower is better quality, 30 is good for webm previews)
        "-b:v", "0",     # Let CRF decide bitrate
        "-vf", "scale=-2:720", # Height 720p, width auto-calculated to be even
        str(output_webm)
    ]
    
    # Generate jpeg thumbnail of the first frame
    jpg_cmd = [
        "ffmpeg", "-y", "-i", str(mp4_path),
        "-frames:v", "1",
        "-q:v", "2",
        "-vf", "scale=-2:720",
        str(output_jpg)
    ]
    
    try:
        # We use check_call to throw an exception if the process fails, but suppress output to not spam terminal
        subprocess.run(webm_cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        subprocess.run(jpg_cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        print(f"  -> Created {output_webm.name} and {output_jpg.name}")
    except subprocess.CalledProcessError as e:
        print(f"  -> Failed processing {filename}")

if __name__ == "__main__":
    ensure_dirs()
    if not DOWNLOADS_DIR.exists():
        print(f"Directory {DOWNLOADS_DIR} not found.")
        exit(1)
        
    for mp4_file in DOWNLOADS_DIR.glob("*.mp4"):
        # Use python multiprocessing if needed, but sequentially is safer on resources
        process_video(mp4_file)
    print("Video processing complete!")
