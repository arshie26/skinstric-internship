const MAX_SIZE = 1024;

export function toBase64(source: CanvasImageSource, width: number, height: number) {
    const scale = Math.min(1, MAX_SIZE / Math.max(width, height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    canvas.getContext("2d")?.drawImage(source, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.9);
}
