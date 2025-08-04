import { DataExporter } from "./DataExporter";
import { writeFileSync, existsSync, mkdirSync } from "fs";
import { dirname } from "path";

export class CsvExporter extends DataExporter {
  protected render(): string {
    const headers = ["id", "name", "email", "phone"];
    const rows = this.data.map(user =>
      [user.id, user.name, user.email, user.phone].join(",")
    );
    return [headers.join(","), ...rows].join("\n");
  }

  protected save(): void {
    const outputPath = "./output/users.csv";
    const dir = dirname(outputPath);
    if (!existsSync(dir)) {
      mkdirSync(dir, { recursive: true });
    }
    writeFileSync(outputPath, this.result, "utf-8");
  }
}
