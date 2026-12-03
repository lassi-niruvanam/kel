import { expect } from "aegir/chai";
import { obtenir } from "@constl/utils-tests";
import {
  Kel,
  runukRucheelRajilanïkChabäl,
  runukRucheelRubiChabäl,
  runukRucheelRunukChabäl,
  runukRucheelRutzibanemChabäl,
  type RucholajEtamabälChabäl,
} from "../ruxeel/index.ts";
import { asn, créerConstellationsTest } from "./samajibäl.ts";
import type { Oublier } from "@constl/interface";
import type { Constellation } from "@constl/ipa";

describe("Kel", function () {
  let kel: Kel;
  let constls: Constellation[];
  let fermer: Oublier;

  before(async () => {
    ({ constls, fermer } = await créerConstellationsTest({ n: 1 }));
    kel = new Kel({ chumil: constls[0] });
  });
  after(async () => {
    if (fermer) await fermer();
  });

  it("rujalaxïk retamab'äl", async () => {
    const cholaj: RucholajEtamabälChabäl = {
      [runukRucheelRunukChabäl]: "Jun k'ak' ch'ab'äl",
      [runukRucheelRajilanïkChabäl]: "Jun rajilanïk",
      [runukRucheelRubiChabäl]: "Rub'i' ri ch'ab'äl",
      [runukRucheelRutzibanemChabäl]: "ltn",
    };
    await kel.tachilabejChabäl(cholaj);

    const taqChabäl = await obtenir<string[]>(({ si }) =>
      asn(
        kel.tatzeqelbejKonojelChabäl({
          sm: si((x) => !!x?.includes("Jun k'ak' ch'ab'äl")),
        }),
      ),
    );

    expect(taqChabäl).to.include("Jun k'ak' ch'ab'äl");
  });
});
