# Just Sorry — 100 Languages in Sakura Bloom

A heartfelt, decorative 3D botanical Cherry Blossom (Sakura) experience expressing **"I'm sorry"** across **100 world languages**.

Built on the 5-stage procedural Sakura animation architecture from `flower2_python` (`generate_sakura_animation.py`), paired with an ornate, shareable Netlify-ready interactive web showcase.

## Features

- **5-Stage Procedural Sakura Growth**: Mahogany branch growth, calyx bud swelling, 5-petal unfolding with bilobed apical clefts, radial stamens with golden-amber anthers, serrated bronze-green leaves, bokeh glow, and drifting Sakura petals.
- **Decorative 100-Language Apology Medallion**: Cycles gracefully through 100 verified world scripts (English, Hindi, Japanese, Korean, Arabic, Urdu, Tamil, Bengali, French, Sanskrit, etc.) with transliterations.
- **100 Languages Petal Mosaic**: Searchable rose-gold petal gallery to jump directly to any language.
- **Interactive Petals**: Tap or click anywhere in the night sky to scatter drifting Sakura petals.
- **Personalized Recipient Link**: Append `?to=Name` to the URL (e.g. `https://your-site.netlify.app/?to=Ananya`) to personalize the top crest line.

## Netlify Deployment

Deploy directly with zero build step:
- **Build command**: *(leave empty)*
- **Publish directory**: `.` (`netlify.toml` included)

## Python Video Renderer (`flower2_python`)

To render the standalone 9:16 3D Sakura animation MP4 via Python:

```bash
pip install numpy opencv-python
python generate_sakura_animation.py
```
