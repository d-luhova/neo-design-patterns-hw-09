import { readFileSync } from "fs";
import { UserData } from "../data/UserData";
import { XMLParser } from "fast-xml-parser";

export class XmlIterator implements Iterable<UserData> {
  private users: UserData[];

  constructor(filePath: string) {
    const xmlData = readFileSync(filePath, "utf-8");
    const parser = new XMLParser();
    const jsonObj = parser.parse(xmlData);
    this.users = jsonObj.users.user as UserData[];
  }

  *[Symbol.iterator](): Iterator<UserData> {
    for (const user of this.users) {
      yield user;
    }
  }
}
