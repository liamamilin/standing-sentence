(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else {
    root.SS = root.SS || {};
    root.SS.diagram = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  function roleOf(id) {
    if (id === "do") return "object";
    if (id === "io") return "indirect";
    if (id === "conj") return "join";
    if (id === "prep" || id === "p") return "prep";
    if (id === "op" || id === "o") return "prep-object";
    if (id === "adj") return "adjective";
    if (id === "adv") return "adverb";
    if (id === "ij") return "burst";
    if (id === "pn" || id === "pa") return "complement";
    if (/^s/.test(id)) return "subject";
    if (/^v/.test(id)) return "verb";
    return "verb";
  }

  function relationText(id) {
    var role = roleOf(id);
    var text = {
      subject: "That word is not the focus on this baseline. The subject sits left of the vertical divider.",
      verb: "That word is not the verb. The verb sits on the baseline to the right of the subject divider.",
      object: "That word does not receive the action. A direct object stays on the baseline after a divider that does not drop below the line.",
      indirect: "That word is not the receiver of the object. An indirect object hangs under the verb on its own slant, and it is not the direct object.",
      join: "A coordinating conjunction belongs on the link between the two baselines, not inside either predicate.",
      prep: "The preposition sits on the slant that leaves the word it modifies.",
      "prep-object": "That noun completes the preposition. It sits on the horizontal line at the end of the slant, not on the verb's baseline.",
      adjective: "An adjective hangs on a slant under the noun it modifies. It is not a complement.",
      adverb: "An adverb hangs on a slant under the word it modifies. It does not receive the action.",
      burst: "An interjection stays off the baseline. It is not the subject.",
      complement: "A predicate noun or adjective follows a slanted divider back toward the subject, not a direct-object divider."
    };
    return text[role];
  }

  function line(x1, y1, x2, y2, kind) {
    return { x1: x1, y1: y1, x2: x2, y2: y2, kind: kind };
  }

  function spot(id, x, y) {
    return { id: id, x: x, y: y, role: roleOf(id) };
  }

  function geometry(slots) {
    var ids = {};
    slots.forEach(function (slot) { ids[slot.id] = true; });
    var lines = [];
    var places = [];
    var compound = !!(ids.s1 && ids.s2);
    if (compound) {
      lines.push(line(36, 78, 250, 78, "baseline"));
      lines.push(line(36, 168, 250, 168, "baseline"));
      lines.push(line(120, 62, 120, 94, "subject-divider"));
      lines.push(line(120, 152, 120, 184, "subject-divider"));
      lines.push(line(270, 78, 270, 168, "compound-join"));
      lines.push(line(250, 78, 290, 78, "compound-step"));
      lines.push(line(250, 168, 290, 168, "compound-step"));
      if (ids.s1) places.push(spot("s1", 48, 62));
      if (ids.v1) places.push(spot("v1", 136, 62));
      if (ids.s2) places.push(spot("s2", 48, 152));
      if (ids.v2) places.push(spot("v2", 136, 152));
      if (ids.conj) places.push(spot("conj", 248, 112));
      if (ids.adv) {
        lines.push(line(160, 78, 190, 112, "modifier-slant"));
        places.push(spot("adv", 168, 112));
      }
      if (ids.adj) {
        lines.push(line(70, 78, 70, 112, "modifier-slant"));
        places.push(spot("adj", 48, 112));
      }
      if (ids.prep) {
        lines.push(line(180, 78, 230, 120, "prep-slant"));
        lines.push(line(210, 120, 280, 120, "prep-base"));
        places.push(spot("prep", 188, 96));
        if (ids.op) places.push(spot("op", 214, 104));
        if (ids.gate) places.push(spot("gate", 214, 104));
      }
      if (ids.ij) places.push(spot("ij", 36, 18));
      slots.forEach(function (slot) {
        if (!places.some(function (place) { return place.id === slot.id; })) {
          places.push(spot(slot.id, 40, 20));
        }
      });
      return { width: 340, height: 210, lines: lines, places: places, kind: "compound" };
    }

    var y = 88;
    lines.push(line(28, y, ids.do ? 320 : 250, y, "baseline"));
    var subjectId = ids.s ? "s" : null;
    if (subjectId) lines.push(line(118, y - 18, 118, y + 18, "subject-divider"));
    if (subjectId) places.push(spot(subjectId, 40, y - 28));
    var verbId = ids.v ? "v" : null;
    if (verbId) places.push(spot(verbId, 132, y - 28));
    if (ids.do) {
      lines.push(line(230, y - 18, 230, y, "object-divider"));
      places.push(spot("do", 244, y - 28));
    }
    if (ids.io) {
      lines.push(line(168, y, 150, y + 42, "indirect-slant"));
      lines.push(line(140, y + 42, 220, y + 42, "indirect-base"));
      places.push(spot("io", 146, y + 46));
    }
    if (ids.pn || ids.pa) {
      var cid = ids.pn ? "pn" : "pa";
      lines.push(line(210, y, 250, y - 36, "complement-slant"));
      places.push(spot(cid, 230, y - 52));
    }
    if (ids.p || ids.prep) {
      var pid = ids.prep ? "prep" : "p";
      var oid = ids.op ? "op" : "o";
      lines.push(line(190, y, 236, y + 48, "prep-slant"));
      lines.push(line(220, y + 48, 310, y + 48, "prep-base"));
      places.push(spot(pid, 198, y + 16));
      if (ids[oid]) places.push(spot(oid, 228, y + 52));
    }
    if (ids.adj && subjectId) {
      lines.push(line(70, y, 48, y + 40, "modifier-slant"));
      places.push(spot("adj", 28, y + 44));
    }
    if (ids.adv && verbId) {
      lines.push(line(170, y, 176, y + 40, "modifier-slant"));
      places.push(spot("adv", 160, y + 44));
    }
    if (ids.ij) places.push(spot("ij", 28, 18));
    slots.forEach(function (slot) {
      if (!places.some(function (place) { return place.id === slot.id; })) places.push(spot(slot.id, 40, 24));
    });
    return { width: 340, height: 180, lines: lines, places: places, kind: ids.do ? "object" : (ids.io ? "indirect" : ((ids.p || ids.prep) ? "prep" : "clause")) };
  }

  function svg(slots, filled) {
    var model = geometry(slots);
    var parts = ['<svg class="diagram-svg" viewBox="0 0 ' + model.width + " " + model.height + '" role="group" aria-label="Sentence diagram. Baselines, dividers, and slants are the relations. Place each word on the part of the drawing that matches its job.">'];
    model.lines.forEach(function (item) {
      var dash = item.kind === "compound-join" ? ' stroke-dasharray="4 3"' : "";
      parts.push('<line x1="' + item.x1 + '" y1="' + item.y1 + '" x2="' + item.x2 + '" y2="' + item.y2 + '" data-line="' + item.kind + '"' + dash + ' />');
    });
    model.places.forEach(function (place) {
      var word = (filled && filled[place.id]) || "";
      parts.push('<g class="diagram-spot" transform="translate(' + place.x + " " + place.y + ')">');
      parts.push('<text class="diagram-word" x="36" y="16" text-anchor="middle">' + escapeXml(word) + "</text>");
      parts.push('<rect class="diagram-hit" x="0" y="0" width="72" height="28" rx="4" data-act="place" data-hot="' + escapeXml(place.id) + '" role="button" tabindex="0" aria-label="' + escapeXml(relationText(place.id)) + '" />');
      parts.push("</g>");
    });
    parts.push("</svg>");
    return { markup: parts.join(""), model: model };
  }

  function escapeXml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  return { roleOf: roleOf, relationText: relationText, geometry: geometry, svg: svg };
});
