#!/usr/bin/env -S node
import { Migration, MigrationCLI } from "@prisma/orm-postgres/migration";
import type { Contract as End } from "../../snapshots/1d98134f4658c998a72790e6a17b745d1af31ac0ea6357aa92d87f7429f09499/contract";
import endContract from "../../snapshots/1d98134f4658c998a72790e6a17b745d1af31ac0ea6357aa92d87f7429f09499/contract.json" with {
  type: "json",
};
import type { Contract as Start } from "../../snapshots/37836e4324ab1081384f93187495ce7466b8ab18d0a063772ca6be4b9c55cde6/contract";
import startContract from "../../snapshots/37836e4324ab1081384f93187495ce7466b8ab18d0a063772ca6be4b9c55cde6/contract.json" with {
  type: "json",
};

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.setDefault({
        column: "updatedAt",
        defaultSql: "DEFAULT (now())",
        schema: "public",
        table: "account",
      }),
      this.setDefault({
        column: "updatedAt",
        defaultSql: "DEFAULT (now())",
        schema: "public",
        table: "comment",
      }),
      this.setDefault({
        column: "updatedAt",
        defaultSql: "DEFAULT (now())",
        schema: "public",
        table: "session",
      }),
      this.setDefault({
        column: "updatedAt",
        defaultSql: "DEFAULT (now())",
        schema: "public",
        table: "ticket",
      }),
      this.setDefault({
        column: "updatedAt",
        defaultSql: "DEFAULT (now())",
        schema: "public",
        table: "user",
      }),
      this.setDefault({
        column: "updatedAt",
        defaultSql: "DEFAULT (now())",
        schema: "public",
        table: "verification",
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
