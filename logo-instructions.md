# How to Add Your Logo to the Navbar

Follow these simple steps to add your logo to the navbar:

1. **Prepare your logo**:
   - Create a PNG or SVG version of your logo with a transparent background
   - Resize it to approximately 64x64 pixels (it will be displayed smaller)
   - Name the file `logo.png` or `logo.svg`

2. **Upload your logo**:
   - Place the logo file in the `/public` folder of your project

3. **Enable the logo in the code**:
   - Open the file `components/logo.tsx`
   - Change `const useImage = false` to `const useImage = true`
   - If you used SVG format, change `src="/logo.png"` to `src="/logo.svg"`

4. **Adjust if needed**:
   - If your logo needs different dimensions, you can adjust the width and height values in the sizes object
   - You may also want to adjust the gap between the logo and text by modifying the `gap-2` class in the Link component

That's it! Your logo should now appear in the navbar.
