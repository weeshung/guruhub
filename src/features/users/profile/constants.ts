//user avatar upload requirements
export const MAX_UPLOAD_SIZE = {
    control: 1024 * 1024,
    message: "File size must be less than 1MB"
}

export const ACCEPTED_FILE_TYPES = {
    control: ["image/png","image/jpg", "image/jpeg", "image/webp", "image/gif"],
    message: "File type not supported. Only JPG, PNG, GIF & WEBP are accepted"
}