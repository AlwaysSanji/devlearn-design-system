(() => {
  const STAGES = [
    {
      code: `$ ./your_git init\nInitialized git directory\n\n$ ls -la .git\nHEAD        -> ref: refs/heads/main\nobjects/    (content-addressable store)\nrefs/heads/ (branch pointers)\n\n✓ test stage-01: directory structure OK`,
      desc: "Initialize .git/objects, .git/refs, and HEAD pointer."
    },
    {
      code: `$ echo -n "hello world" > hello.txt\n$ ./your_git hash-object -w hello.txt\n95d09f2b10159347eece71399a7e2e907ea3df4f\n\n$ ./your_git cat-file -p 95d09f2b...\nhello world\n\n✓ test stage-02: zlib + SHA-1 blob verified`,
      desc: "Store and read zlib-compressed SHA-1 blob objects."
    },
    {
      code: `$ ./your_git write-tree\n4b825dc642cb6eb9a060e54bf8d69288fbee4904\n\n$ ./your_git ls-tree --name-only 4b825dc6...\nREADME.md\nhello.txt\nsrc/\n\n✓ test stage-03: recursive tree serialization OK`,
      desc: "Serialize directories into recursive Git tree objects."
    },
    {
      code: `$ ./your_git commit-tree 4b825d -m "initial"\n7c4a8d09ca3762af61e59520943dc26494f8941b\n\n$ cat .git/refs/heads/main\n7c4a8d09ca3762af61e59520943dc26494f8941b\n\n✓ test stage-04: commit object & parent link OK`,
      desc: "Create commit objects linked to parent SHA-1 hashes."
    }
  ];

  const codeEl = document.getElementById("term-code");
  const descEl = document.getElementById("term-desc");
  function showStage(i) {
    codeEl.textContent = STAGES[i].code;
    descEl.textContent = STAGES[i].desc;
    document.querySelectorAll(".stage-tab").forEach((t, idx) => t.classList.toggle("active", idx === i));
  }
  document.querySelectorAll(".stage-tab").forEach((t) => {
    t.addEventListener("click", () => showStage(Number(t.dataset.stage)));
  });
  showStage(0);

  document.getElementById("start-git").addEventListener("click", () => {
    showStage(0);
    document.querySelector(".term-card").scrollIntoView({ behavior: "smooth", block: "center" });
  });

  const toast = document.getElementById("copy-toast");
  document.querySelectorAll(".swatch").forEach((sw) => {
    sw.addEventListener("click", () => {
      const val = sw.dataset.copy;
      navigator.clipboard?.writeText(val).catch(() => {});
      toast.textContent = `Copied: ${val}`;
    });
  });

  document.getElementById("copy-tokens").addEventListener("click", (e) => {
    const txt = document.getElementById("token-code").textContent;
    navigator.clipboard?.writeText(txt).catch(() => {});
    e.target.textContent = "Copied!";
    setTimeout(() => { e.target.textContent = "Copy CSS Tokens"; }, 1400);
  });
})();
