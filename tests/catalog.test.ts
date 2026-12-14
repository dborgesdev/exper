import assert from "node:assert/strict";
import test from "node:test";
import { colors, comparison, formatPrice, models } from "../src/data/catalog.ts";

test("três configurações têm nomes e ordem definidos", () => {
  assert.deepEqual(
    models.map((model) => model.name),
    ["Radio", "Hybrid", "Connect"],
  );
});

test("cada configuração tem seu preço em reais e o catálogo inclui o Verde", () => {
  assert.deepEqual(
    models.map(({ price }) => formatPrice(price).replace(/\s/g, " ")),
    ["R$ 1.379,76", "R$ 1.879,79", "R$ 2.199,77"],
  );
  assert.equal(colors.find(({ name }) => name === "Verde")?.image, "verde");
});

test("intercomunicação e alcance pertencem exclusivamente ao Exper Connect", () => {
  const intercom = comparison.find(([label]) =>
    label.includes("Intercomunicação"),
  );
  const alcance = comparison.find(([label]) => label.includes("Alcance"));
  assert.deepEqual(intercom?.slice(1), [false, false, true]);
  assert.deepEqual(alcance?.slice(1), ["—", "—", "Até 800 m"]);
});

test("Bluetooth e autonomia apenas nas configurações compatíveis", () => {
  assert.deepEqual(
    comparison
      .find(([label]) => label === "Conectividade Bluetooth®")
      ?.slice(1),
    [false, true, true],
  );
  assert.deepEqual(
    comparison.find(([label]) => label.includes("Autonomia"))?.slice(1),
    ["—", "4 h", "4 h"],
  );
  assert.deepEqual(
    comparison.find(([label]) => label.includes("recarga"))?.slice(1),
    ["—", "2 h", "2 h"],
  );
});
