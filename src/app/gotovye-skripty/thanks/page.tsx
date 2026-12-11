import fs from "fs";
import path from "path";

export default function Page() {
  const filePath = path.join(process.cwd(), "src/app/gotovye-skripty/thanks/page.html");
  const htmlContent = fs.readFileSync(filePath, "utf-8");

  return (
    <div
      dangerouslySetInnerHTML={{ __html: htmlContent }}
      suppressHydrationWarning
    />
  );
}
