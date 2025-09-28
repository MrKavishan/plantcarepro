const Banner = require('../model/banner');
const fs = require('fs');
const path = require('path');

const createBanner = async ({ title, imageUrl, file, hostUrl }) => {
  // if a file was uploaded, build accessible URL
  let finalImageUrl = imageUrl || null;
  if (file) {
    // hostUrl should be like: http://localhost:5000  (controller provides)
    finalImageUrl = `${hostUrl}/uploads/${file.filename}`;
  }

  if (!finalImageUrl) throw new Error('No image provided');

  const banner = new Banner({ title, imageUrl: finalImageUrl });
  return await banner.save();
};

const deleteBanner = async (id) => {
  // 1) Find the banner document first
  const banner = await Banner.findById(id);
  if (!banner) throw new Error('Banner not found');

  // 2) Remove local file if it points under /uploads/
  try {
    const url = banner.imageUrl || '';
    const uploadsMarker = '/uploads/';
    const idx = url.indexOf(uploadsMarker);

    if (idx !== -1) {
      // filename (or subpath) after '/uploads/'
      const filenameOrPath = url.slice(idx + uploadsMarker.length); // e.g. "2025/06/file.jpg" or "file.jpg"
      // build absolute path relative to project root
      const filePath = path.join(process.cwd(), 'uploads', filenameOrPath);

      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
        if (process.env.NODE_ENV === 'development' || true) {
          console.log(`[bannerService] deleted file: ${filePath}`);
        }
      } else {
        if (process.env.NODE_ENV === 'development' || true) {
          console.warn(`[bannerService] file not found (so won't delete): ${filePath}`);
        }
      }
    } else {
      if (process.env.NODE_ENV === 'development' || true) {
        console.log('[bannerService] imageUrl not a local uploads path, skipping file delete.');
      }
    }
  } catch (err) {
    // log error but continue to remove DB record
    console.warn('[bannerService] error while deleting file:', err?.message ?? err);
  }

  // 3) Delete the DB record using a Mongoose model method (avoid deprecated `remove()` call)
  // Using findByIdAndDelete ensures deletion even if banner is not a full Mongoose Document
  const deleted = await Banner.findByIdAndDelete(id);
  // Optionally, if you prefer to call banner.deleteOne() when `banner` is a Document:
  // await banner.deleteOne();

  return deleted || banner; // return deleted doc (or the previously found banner as fallback)
};

const getAllBanners = async () => {
  return Banner.find().sort({ createdAt: -1 });
};

module.exports = { createBanner, deleteBanner, getAllBanners };
