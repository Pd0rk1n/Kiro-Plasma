rm -rf ~/.local/share/Steam/userdata/*/*/remote/
fish
/usr/bin/hollywood -s 16 -d 10
/usr/bin/hollywood -s 6 -d 10
grep -o 'group-title="[^"]*"' ~/iptv.m3u | sort | uniq -c | sort -nr | head -n 40
head -n 10 ~/iptv.m3u
awk 'BEGIN{print "#EXTM3U"} /^#EXTINF/{info=$0; getline url; if (url ~ /\.ts$/ && info ~ /,(CA|CAN|USA|US|UK|SPORT|NHL|MLB|TSN|SN)[ |:-]/i) {print info; print url}}' ~/iptv.m3u > ~/clean_iptv.m3u && ls -lh ~/clean_iptv.m3u && grep -c "^#EXTINF" ~/clean_iptv.m3u
tr -d '\r' < ~/iptv.m3u | awk 'BEGIN{print "#EXTM3U"} /^#EXTINF/{info=$0; getline url; if (url ~ /\.ts$/ && info ~ /,(CA|CAN|USA|US|UK|SPORT|NHL|MLB|TSN|SN)[ |:-]/i) {print info; print url}}' > ~/clean_iptv.m3u && ls -lh ~/clean_iptv.m3u && grep -c "^#EXTINF" ~/clean_iptv.m3u
chmod 755 /home/pd0rk1n && chmod 644 /home/pd0rk1n/clean_iptv.m3u
fish
sudo -u jellyfin head -n 4 /home/pd0rk1n/clean_iptv.m3u
fish
