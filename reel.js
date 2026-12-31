// The Instagram reel of this site. Made with tools/reel/render.mjs
export default {
  url: 'index.html?film', hook: 'I wrote a Christmas tree\nin 26 languages', hookTop: 26, bg: '#03050a', split: .64, ready: w => !!w.site,
  music: { root: 60, scale: 'major', chords: [0, 5, 3, 4], bpm: 92, lead: 'box', seed: 5, pad: .6 }, siteSound: .7,
  async play(r) {
    const s = r.win.site, seen = () => { const c = s.camera.position; return s.baubles.filter(b => b.position.x * c.x + b.position.z * c.z > 1.6 && !b.userData.read).sort((a, b) => Math.abs(s.at(a)[0] - 216) - Math.abs(s.at(b)[0] - 216))[0] || s.baubles[0]; };
    s.again(); s.controls.autoRotateSpeed = 2;
    r.code('tree.js', `// no wires, no needles, only words\nconst words = ["Merry Christmas",\n  "Feliz Navidad", "God jul", ...];\n\nfor (const branch of tree) {\n  branch.write(words.next());\n}`, 4.2);
    await r.wait(3); r.hideHook(); await r.wait(2.9);
    r.code('lights.js', `// one ribbon, 900 lights\nribbon.climb(tree, { turns: 5 });\nlights.forEach((light, i) => {\n  light.on({ after: i * 2 });\n});`, 2.6);
    await r.wait(3.1);
    r.code('wishes.js', `// every bauble keeps a wish\nbauble.onTap = () => {\n  bauble.ring();\n  paper.write(bauble.wish);\n};`, 2);
    for (let i = 0; i < (r.short ? 2 : 4); i++) { const b = seen(); b.userData.read = 1; await r.tap(...s.at(b)); await r.wait(r.short ? 2.5 : 3.1); }
    r.code('gifts.js', `// what is inside?\ngift.open();\nfor (const letter of "MERRY XMAS")\n  letter.jumpOut();`, 1.6);
    const g = [...s.gifts].sort((a, b) => a.position.distanceTo(s.camera.position) - b.position.distanceTo(s.camera.position));
    for (let i = 0; i < 3; i++) { await r.tap(...s.at(g[i])); await r.wait(.35); }
    await r.wait(1.3); r.code('sky.js', `// now send it to the sky\nfor (const light of tree.lights) {\n  light.leave(branch);\n  light.write("Merry Christmas, Noor");\n}`, 2.2); await r.wait(1.1);
    r.mark('finale'); s.toSky(); r.full(1.4); await r.wait(r.short ? 6 : 7.5);
    await r.note('Noor,', 'I could not pick one language,<br>so I used all of them.', 'Yours, Sam', r.short ? 2.8 : 3.6); await r.fade(.5);
  }
};
