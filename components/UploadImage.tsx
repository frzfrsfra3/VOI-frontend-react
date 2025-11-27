export default function UploadImage({ onChange }: any) {
    return (
      <input
        type="file"
        accept="image/*"
        onChange={(e) => onChange(e.target.files?.[0] || null)}
      />
    );
  }
  