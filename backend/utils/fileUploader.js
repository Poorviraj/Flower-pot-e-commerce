const cloudinary = require("../config/cloudinary"); // ✅ import config
const fs = require("fs");

// ✅ Upload single or multiple files to Cloudinary
exports.uploadFilesToCloudinary = async (files, folder) => {
    try {
        // Normalize to array
        const fileArray = Array.isArray(files) ? files : [files];
        const uploadResults = [];

        for (const file of fileArray) {
            const result = await cloudinary.uploader.upload(file.tempFilePath, {
                folder,
                resource_type: "auto",
            });

            uploadResults.push(result.secure_url);

            // 🧹 Clean up temp file
            fs.unlink(file.tempFilePath, (err) => {
                if (err) console.error("Failed to delete temp file:", err);
            });
        }

        return uploadResults;
    } catch (error) {
        console.error("Error uploading to Cloudinary:", error);
        throw new Error("File upload failed");
    }
};
