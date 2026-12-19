# Nevix Windows builds (x64)

Built by GitHub Actions on windows-latest (the CI job also silently installs, launches and uninstalls Nevix on a real Windows runner). Split into <100 MB parts because of GitHub's file limit. Rejoin in `cmd`:

    copy /b Nevix-Setup.exe.00.part+Nevix-Setup.exe.01.part+Nevix-Setup.exe.02.part Nevix-Setup.exe
    copy /b Nevix-Portable.exe.00.part+Nevix-Portable.exe.01.part+Nevix-Portable.exe.02.part Nevix-Portable.exe

Verify with `certutil -hashfile Nevix-Setup.exe SHA256` against `SHA256SUMS.txt`. Not code-signed, so SmartScreen will warn.
