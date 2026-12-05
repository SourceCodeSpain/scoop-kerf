# Scoop bucket for Kerf

[Kerf](https://kerfcss.dev) is a CSS framework that checks your design system and accessibility as you build. This bucket installs the standalone `kerf`, which needs no Node, on Windows.

```powershell
scoop bucket add kerf https://github.com/SourceCodeSpain/scoop-kerf
scoop install kerf/kerf
kerf init
kerf build --live
```

`scoop update kerf` updates it. The manifest follows [Kerf's releases](https://github.com/SourceCodeSpain/kerf/releases) on its own: a workflow checks for a new one every six hours and tests the install on Windows.

Other ways to install, including npm, macOS and Linux: [kerfcss.dev/docs/#install](https://kerfcss.dev/docs/#install).
