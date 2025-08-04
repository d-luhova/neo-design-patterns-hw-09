import { readFileSync } from "fs";
import { UserData } from "../data/UserData";

export class CsvIterator implements Iterable<UserData> {
  private users: UserData[];

  constructor(filePath: string) {
    const fileContent = readFileSync(filePath, "utf-8");
    this.users = this.parseCsv(fileContent);
  }

  private parseCsv(data: string): UserData[] {
    const lines = data.trim().split(/\r?\n/);
    const headers = lines.shift()?.split(",") ?? [];

    return lines.map(line => {
      const values = line.split(",");
      const user: any = {};
      headers.forEach((header, idx) => {
        const key = header.trim();
        let value: any = values[idx].trim();

        if (key === "id") {
          value = Number(value);
        }

        user[key] = value;
      });
      return user as UserData;
    });
  }

  *[Symbol.iterator](): Iterator<UserData> {
    for (const user of this.users) {
      yield user;
    }
  }
}
