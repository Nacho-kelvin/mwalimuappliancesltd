Improve images automation

This folder contains a script and a GitHub Actions workflow that upscales and optimizes images in the repository.

How it works:
- The workflow runs on push to the improve-images branch (and can be run manually).
- It installs Python + Pillow, runs tools/upscale_images.py, then commits any changed images back to the same branch.

Notes and recommendations:
- The included script uses Pillow (CPU) upscaling (Lanczos + unsharp mask). It gives a fast quality improvement but is not as strong as GPU AI upscalers (Real-ESRGAN).
- If you want higher-quality AI upscaling, we can add a workflow that runs Real-ESRGAN in a self-hosted runner with a GPU or via a cloud service.
- After this branch gets updated, opening a Pull Request will let Vercel create a preview deployment if Vercel is connected to the repository.
