#!/usr/bin/env fish

echo "=========================================================="
echo " Restoring System Configurations & Launcher Fixes..."
echo "=========================================================="

# 1. Ensure required target directories exist
mkdir -p ~/.local/bin
mkdir -p ~/.local/share/applications
mkdir -p ~/.config/autostart
mkdir -p ~/.config/hypr
mkdir -p ~/.config/noctalia
mkdir -p ~/.config/kiro-hyprland-noctalia
mkdir -p ~/.config/variety

# 2. Restore Launch Scripts
echo "--> Restoring scripts to ~/.local/bin..."
if test -f launch-att
    cp launch-att ~/.local/bin/
    chmod +x ~/.local/bin/launch-att
end

# Copy any variety custom launch script if present
for script in *variety*
    if test -f $script; and not string match -q "*.desktop" $script
        cp $script ~/.local/bin/
        chmod +x ~/.local/bin/$script
    end
end

# 3. Restore Application Launcher Icons (.desktop files)
echo "--> Restoring desktop shortcuts to ~/.local/share/applications..."
for desktop_file in *.desktop
    if test -f $desktop_file
        cp $desktop_file ~/.local/share/applications/
    end
end

# Copy Variety autostart entry if present
for autostart in *variety*.desktop
    if test -f $autostart
        cp $autostart ~/.config/autostart/
    end
end

# 4. Restore Config Directories
echo "--> Restoring config folders to ~/.config/..."
if test -d noctalia
    cp -r noctalia/* ~/.config/noctalia/
end

if test -d kiro-hyprland-noctalia
    cp -r kiro-hyprland-noctalia/* ~/.config/kiro-hyprland-noctalia/
end

if test -d hypr
    cp -r hypr/* ~/.config/hypr/
end

if test -d variety
    cp -r variety/* ~/.config/variety/
end

# 5. Refresh System Desktop Database
echo "--> Refreshing desktop database..."
update-desktop-database ~/.local/share/applications/ >/dev/null 2>&1

echo "=========================================================="
echo " All files restored successfully!"
echo "=========================================================="
