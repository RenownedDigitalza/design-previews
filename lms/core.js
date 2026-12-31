const ICONS={
home:["M3.4 11.4 10.500 4.900a2.200 2.200 0 0 1 3 0l7.100 6.500M5.600 9.800v7.700a3 3 0 0 0 3 3h6.800a3 3 0 0 0 3-3V9.800","M9.900 20.500v-4.900a2.100 2.100 0 0 1 4.200 0v4.900z"],
book:["M12 6.700C10 5 7.200 4.300 4.200 4.500A1.300 1.300 0 0 0 3 5.800v11.400a1.300 1.300 0 0 0 1.400 1.300c2.900-.2 5.600.4 7.600 2 2-1.600 4.700-2.200 7.600-2a1.300 1.300 0 0 0 1.400-1.300V5.800a1.300 1.300 0 0 0-1.200-1.300c-3-.2-5.800.5-7.800 2.200zM12 6.700v13.800","M14.800 5.200l3.400-.7v7l-1.700-1.400-1.700 1.900z"],
tasks:["M8.500 4.500h7A4.500 4.500 0 0 1 20 9v6a4.500 4.500 0 0 1-4.500 4.500h-7A4.500 4.500 0 0 1 4 15V9a4.500 4.500 0 0 1 4.500-4.500zM8.300 12.200l2.600 2.500 4.800-5.200"],
chart:["M3 20.500h18M4.200 17v-3.500a1.700 1.700 0 0 1 3.400 0V17M16.400 17V9.700a1.700 1.700 0 0 1 3.400 0V17","M10.100 17.900V5.300a1.900 1.900 0 0 1 3.800 0v12.600z"],
cal:["M7.500 4.700h9A4.500 4.500 0 0 1 21 9.200V16a4.500 4.500 0 0 1-4.500 4.500h-9A4.500 4.500 0 0 1 3 16V9.200a4.500 4.500 0 0 1 4.500-4.500zM3.200 10h17.600M8 3v3.200M16 3v3.200","M14 12.800h2.200a1.300 1.300 0 0 1 1.300 1.300v1.800a1.300 1.300 0 0 1-1.300 1.300H14a1.300 1.300 0 0 1-1.300-1.300v-1.800a1.300 1.300 0 0 1 1.300-1.300z"],
msg:["M8 4.200h8a5 5 0 0 1 5 5v3a5 5 0 0 1-5 5h-3.600l-3.700 3.100a.7.7 0 0 1-1.200-.6v-2.500A5 5 0 0 1 3 12.200v-3a5 5 0 0 1 5-5z","M8.600 9.300h6.800a1.400 1.400 0 0 1 0 2.800H8.600a1.400 1.400 0 0 1 0-2.800z"],
bell:["M12 3v1.700M12 4.700a5.800 5.800 0 0 0-5.800 5.800c0 2.700-.6 4.100-1.700 5.300-.6.700-.2 1.700.7 1.700h13.600c.9 0 1.300-1 .7-1.700-1.100-1.200-1.700-2.600-1.700-5.300A5.800 5.800 0 0 0 12 4.700z","M9 19.300h6a3 2.400 0 0 1-6 0z"],
heart:["M12 20.200C7.500 17.200 3.500 13.800 3.500 9.400A4.700 4.700 0 0 1 12 6.600a4.700 4.700 0 0 1 8.500 2.800c0 4.400-4 7.800-8.500 10.800z"],
user:["M4.300 20.300c.7-3.900 3.700-6.100 7.700-6.100s7 2.200 7.700 6.100","M12 3.200a4.300 4.300 0 1 1 0 8.600 4.300 4.300 0 0 1 0-8.600z"],
users:["M9 4a3.500 3.500 0 1 1 0 7 3.500 3.500 0 0 1 0-7zM2.700 19.800c.4-3.700 2.900-5.800 6.300-5.800 1.200 0 2.300.3 3.200.8M13.300 20.300c.3-2.200 1.800-3.500 3.900-3.500s3.600 1.300 3.900 3.500","M17.200 9.700a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5z"],
search:["M10.800 4a6.800 6.800 0 1 1 0 13.600 6.800 6.800 0 0 1 0-13.600zM16 16l4.500 4.500"],
compass:["M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18z","M16.400 7.600l-2.300 6.500-6.500 2.300 2.300-6.500z"],
mega:["M4.500 9.300h3L15 5.200a1 1 0 0 1 1.500.9v11.800a1 1 0 0 1-1.500.9l-7.500-4.100h-3A1.500 1.500 0 0 1 3 13.200v-2.400a1.500 1.500 0 0 1 1.500-1.500zM7 14.700l1.200 4.600","M19 9.300a3.500 3.500 0 0 1 0 5.400z"],
menu:["M4 7h16M4 12h11M4 17h16"],
more:["M5 12h.01M12 12h.01M19 12h.01"],
x:["M17.500 6.500l-11 11M6.500 6.500l11 11"],
right:["M9.500 6l6 6-6 6"],
left:["M14.500 6l-6 6 6 6"],
down:["M6 9.500l6 6 6-6"],
up:["M6 14.500l6-6 6 6"],
upload:["M12 15.500V4M7.500 8.500 12 4l4.500 4.500M4 15.500v1a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4v-1"],
download:["M12 4v11.500M7.500 11l4.500 4.500 4.500-4.500M4 15.500v1a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4v-1"],
clock:["M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM12 7v5l3.200 2","M12 10.500a1.500 1.500 0 1 1 0 3 1.500 1.500 0 0 1 0-3z"],
alert:["M10 4.800 3 17a2.300 2.300 0 0 0 2 3.500h14a2.300 2.300 0 0 0 2-3.500L14 4.800a2.300 2.300 0 0 0-4 0zM12 9.300v4.200","M12 15.300a1.200 1.200 0 1 1 0 2.400 1.200 1.200 0 0 1 0-2.400z"],
check:["M5 12.800l4.600 4.400L19 7"],
file:["M13.500 3.500H8.500A3.500 3.500 0 0 0 5 7v10a3.500 3.500 0 0 0 3.500 3.500h7A3.500 3.500 0 0 0 19 17V9zM8.700 13h6.600M8.700 16.500h4","M13.500 3.500V7a2 2 0 0 0 2 2H19z"],
play:["M8 5.700v12.600a1 1 0 0 0 1.500.9l10-6.300a1 1 0 0 0 0-1.700l-10-6.300a1 1 0 0 0-1.500.8z"],
pause:["M8.500 5.500v13M15.500 5.500v13"],
video:["M6 6h6.500a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3z","M15.500 11.200 21 7.700v8.600l-5.500-3.500z"],
quiz:["M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM9.400 9.700a2.700 2.700 0 0 1 5.200.8c0 1.800-2.600 2.200-2.600 3.700","M12 15.900a1.200 1.200 0 1 1 0 2.400 1.200 1.200 0 0 1 0-2.400z"],
spark:["M10.500 4.500l1.700 4.800 4.800 1.700-4.800 1.700-1.700 4.800-1.700-4.800L4 11l4.800-1.700z","M18 14l1 2.500 2.500 1-2.500 1-1 2.500-1-2.500-2.500-1 2.500-1z"],
sliders:["M4 8h7M17 8h3M4 16h3M13 16h7","M14 5.500a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5zM10 13.500a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5z"],
wifi:["M3.500 3.500l17 17M8.700 16a5 5 0 0 1 6 0M5.200 12.500a10 10 0 0 1 4.600-2.400M18.800 12.500a10 10 0 0 0-2-1.400M2.500 8.800a15 15 0 0 1 3.500-2.200M21.500 8.800A15 15 0 0 0 11 5.200","M12 18.300a1.200 1.200 0 1 1 0 2.400 1.200 1.200 0 0 1 0-2.400z"],
wallet:["M18 8V6.500A2.500 2.500 0 0 0 15.500 4H6a3 3 0 0 0-3 3v9.500a4 4 0 0 0 4 4h11a3 3 0 0 0 3-3V11a3 3 0 0 0-3-3H6.500","M21 12.300v4h-3.500a2 2 0 0 1 0-4z"],
flag:["M5.500 21V4","M5.500 4.300h12a.8.8 0 0 1 .7 1.200l-1.900 3.300 1.900 3.300a.8.8 0 0 1-.7 1.200h-12z"],
zap:["M13 3 5.200 13a.7.7 0 0 0 .6 1.100H11L10 21l8.300-10.300a.7.7 0 0 0-.6-1.100H13z"],
edit:["M12.500 20.500h8M4 20l.8-3.900a2 2 0 0 1 .5-1L15.500 4.900a2.300 2.300 0 0 1 3.300 0l.3.300a2.300 2.300 0 0 1 0 3.300L8.900 18.700a2 2 0 0 1-1 .5z"],
grip:["M9 6h.01M9 12h.01M9 18h.01M15 6h.01M15 12h.01M15 18h.01"],
plus:["M12 5.500v13M5.500 12h13"],
minus:["M5.500 12h13"],
headset:["M4 14v-2a8 8 0 0 1 16 0v2M20 17v.5a3.500 3.500 0 0 1-3.500 3.500H13","M4.500 12.500H6A1.500 1.500 0 0 1 7.500 14v3A1.500 1.500 0 0 1 6 18.500h-.5A2.500 2.500 0 0 1 3 16v-2a1.500 1.500 0 0 1 1.500-1.500zM19.500 12.500H18a1.500 1.500 0 0 0-1.500 1.500v3a1.500 1.500 0 0 0 1.500 1.500h.5A2.500 2.500 0 0 0 21 16v-2a1.500 1.500 0 0 0-1.500-1.500z"],
panel:["M7.500 4h9A4.500 4.500 0 0 1 21 8.500v7a4.500 4.500 0 0 1-4.500 4.500h-9A4.500 4.500 0 0 1 3 15.500v-7A4.500 4.500 0 0 1 7.500 4zM9.500 4v16M13.500 9.500l2.500 2.500-2.500 2.500"],
eye:["M2.800 12.700a1.500 1.500 0 0 1 0-1.400C4.700 7.800 8 5.700 12 5.700s7.300 2.100 9.200 5.600a1.500 1.500 0 0 1 0 1.400c-1.900 3.500-5.200 5.600-9.200 5.600s-7.300-2.100-9.200-5.600z","M12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z"],
lock:["M8 10.500h8a3 3 0 0 1 3 3V17a3.500 3.500 0 0 1-3.500 3.500h-7A3.500 3.500 0 0 1 5 17v-3.500a3 3 0 0 1 3-3zM8 10.500V7.700a4 4 0 0 1 8 0v2.800","M12 13.300a1.500 1.500 0 0 1 .9 2.700v1.200a.9.9 0 0 1-1.800 0V16a1.500 1.500 0 0 1 .9-2.700z"],
send:["M20.300 4.600a.9.900 0 0 0-1-.9L3.800 9.200a.9.900 0 0 0 0 1.700l6.300 2.500a1 1 0 0 1 .5.5l2.500 6.300a.9.900 0 0 0 1.700 0zM10.500 13.500l4-4"],
shield:["M11.300 3.200 5.600 5.400A1.700 1.700 0 0 0 4.500 7v4.500c0 4.300 2.900 7.200 7.500 9.300 4.600-2.100 7.500-5 7.500-9.300V7a1.700 1.700 0 0 0-1.100-1.600l-5.700-2.200a2 2 0 0 0-1.400 0zM8.800 12l2.300 2.200 4.200-4.400"],
layers:["M3.500 12.300l7.600 3.800a2 2 0 0 0 1.800 0l7.600-3.800M3.500 16.500l7.600 3.800a2 2 0 0 0 1.800 0l7.600-3.800","M11.100 3.700a2 2 0 0 1 1.800 0l7 3.500a.7.7 0 0 1 0 1.300l-7 3.500a2 2 0 0 1-1.800 0l-7-3.500a.7.7 0 0 1 0-1.300z"],
inbox:["M7.200 4.500h9.600a2.500 2.500 0 0 1 2.300 1.600L21 12v4.500a3.500 3.500 0 0 1-3.500 3.500h-11A3.500 3.500 0 0 1 3 16.500V12l1.900-5.900a2.500 2.500 0 0 1 2.300-1.600zM3 12.500h4.500a1 1 0 0 1 .9.600 3.900 3.900 0 0 0 7.200 0 1 1 0 0 1 .9-.6H21"],
trend:["M3.500 17l5.300-5.300a1 1 0 0 1 1.400 0l2.600 2.600a1 1 0 0 0 1.400 0L20.500 8M15.500 7.500H21V13"],
building:["M3 20.500h18M5.500 20.500V8a2 2 0 0 1 1.200-1.800l4.500-2a2 2 0 0 1 1.600 0l4.500 2A2 2 0 0 1 18.500 8v12.500M9.300 9.800h.01M14.700 9.800h.01","M9.700 20.500v-4a2.300 2.300 0 0 1 4.600 0v4z"],
camera:["M4 8.500h3.200l1.600-2.500h6.400l1.600 2.500H20v10H4z","M8.800 13.300a3.200 3.200 0 1 0 6.400 0a3.200 3.200 0 1 0-6.400 0"],
mic:["M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3","M12 3a3.200 3.200 0 0 1 3.200 3.200v5a3.200 3.200 0 0 1-6.400 0v-5A3.200 3.200 0 0 1 12 3z"],
link:["M10 13.500a4.500 4.500 0 0 0 6.500.300l3-3a4.500 4.500 0 0 0-6.400-6.400l-1.300 1.300M14 10.500a4.500 4.500 0 0 0-6.500-.3l-3 3a4.500 4.500 0 0 0 6.400 6.400l1.300-1.300"],
copy:["M11.500 8.500h6a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-6a3 3 0 0 1-3-3v-6a3 3 0 0 1 3-3zM5.500 15.300a2 2 0 0 1-2-2V6.500a3 3 0 0 1 3-3h6.800a2 2 0 0 1 2 2"],
refresh:["M20 12a8 8 0 1 1-2.300-5.600L20 8.700M20 4v4.700h-4.700"],
pen:["M4 20l.8-3.900a2 2 0 0 1 .5-1L15.500 4.900a2.300 2.300 0 0 1 3.300 0l.3.300a2.300 2.300 0 0 1 0 3.300L8.900 18.700a2 2 0 0 1-1 .5zM13.500 7l3.500 3.500"],
gift:["M5 11.500h14V17a3.500 3.500 0 0 1-3.500 3.500h-7A3.500 3.500 0 0 1 5 17zM12 7.500C9.500 7.500 7.500 7 7.500 5.200c0-2.700 4-2.500 4.500 2.300.5-4.800 4.500-5 4.500-2.300 0 1.800-2 2.300-4.500 2.300zM12 11.500v9","M5 7.500h14a1.500 1.500 0 0 1 1.500 1.500v1a1.500 1.500 0 0 1-1.500 1.500H5A1.500 1.500 0 0 1 3.500 10V9A1.500 1.500 0 0 1 5 7.500z"],
award:["M12 3a6.300 6.300 0 1 1 0 12.600A6.300 6.300 0 0 1 12 3zM8 14.700 6.900 20a.8.8 0 0 0 1.200.8L12 18.500l3.900 2.300a.8.8 0 0 0 1.200-.8L16 14.700","M12 6.300l.95 1.950 2.150.3-1.550 1.500.37 2.130L12 11.170l-1.920 1.010.37-2.130L8.900 8.550l2.150-.3z"],
star:["M11 3.800a1.100 1.100 0 0 1 2 0l1.900 3.900a1 1 0 0 0 .8.600l4.300.6a1.100 1.100 0 0 1 .6 1.900l-3.100 3a1 1 0 0 0-.3.9l.7 4.300a1.100 1.100 0 0 1-1.600 1.200l-3.800-2a1 1 0 0 0-1 0l-3.800 2a1.100 1.100 0 0 1-1.600-1.200l.7-4.300a1 1 0 0 0-.3-.9l-3.100-3a1.100 1.100 0 0 1 .6-1.900l4.300-.6a1 1 0 0 0 .8-.6z"],
bag:["M7.300 8h9.400a2 2 0 0 1 2 1.800l.8 8a2.500 2.500 0 0 1-2.500 2.700H7a2.500 2.500 0 0 1-2.500-2.700l.8-8a2 2 0 0 1 2-1.800zM8.700 10.500V7a3.300 3.300 0 0 1 6.600 0v3.500","M12 13.200a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"],
coffee:["M4 9h13v5.500a5.500 5.500 0 0 1-5.500 5.500h-2A5.500 5.500 0 0 1 4 14.500zM17 10.500h1a2.700 2.700 0 0 1 0 5.400h-1M8.500 3v2.500M12.500 3v2.500"],
shirt:["M8.500 3.700 4.300 5.900a1.500 1.500 0 0 0-.7 1.900l1.200 2.900a1 1 0 0 0 1.300.5L7.500 10.600V18a2.500 2.500 0 0 0 2.500 2.500h4a2.500 2.500 0 0 0 2.500-2.500v-7.400l1.400.6a1 1 0 0 0 1.300-.5l1.200-2.900a1.500 1.500 0 0 0-.7-1.900L15.500 3.700a3.500 3.500 0 0 1-7 0z","M12.800 11h1a.8.8 0 0 1 .8.800v1.200a1.300 1.300 0 0 1-2.600 0v-1.200a.8.8 0 0 1 .8-.8z"],
image:["M7.500 4h9A4.500 4.500 0 0 1 21 8.500v7a4.500 4.500 0 0 1-4.500 4.500h-9A4.500 4.500 0 0 1 3 15.500v-7A4.500 4.500 0 0 1 7.500 4zM4 17.500l4.300-4.300a1.500 1.500 0 0 1 2.100 0l5.800 5.800M14 14.500l1.300-1.300a1.500 1.500 0 0 1 2.100 0l3 3","M14.800 7.200a1.700 1.700 0 1 1 0 3.400 1.700 1.700 0 0 1 0-3.400z"],
form:["M8.500 5H8a3 3 0 0 0-3 3v9.500a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3h-.5M8.700 12h6.600M8.700 16h4","M10 3h4a1.500 1.500 0 0 1 1.500 1.500v1A1.500 1.500 0 0 1 14 7h-4a1.500 1.500 0 0 1-1.500-1.500v-1A1.500 1.500 0 0 1 10 3z"],
bus:["M8 4h8a4 4 0 0 1 4 4v7a2.500 2.500 0 0 1-2.500 2.500h-11A2.500 2.500 0 0 1 4 15V8a4 4 0 0 1 4-4zM4.200 11.500h15.600M7 17.500V20M17 17.500V20","M8 13.300a1.200 1.200 0 1 1 0 2.400 1.200 1.200 0 0 1 0-2.400zM16 13.300a1.200 1.200 0 1 1 0 2.400 1.200 1.200 0 0 1 0-2.400z"],
receipt:["M5.500 20V6a2.500 2.500 0 0 1 2.500-2.500h8A2.500 2.500 0 0 1 18.500 6v14l-2.200-1.500-2.100 1.500-2.200-1.500L9.800 20l-2.100-1.500zM9 8.300h6","M9.800 11.300h4.400a1.200 1.200 0 0 1 0 2.400H9.800a1.200 1.200 0 0 1 0-2.400z"],
card:["M7 5h10a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4zM3.200 9.700h17.600","M7.600 13h2.300a1.200 1.200 0 0 1 1.200 1.200v.6A1.200 1.200 0 0 1 9.900 16H7.600a1.200 1.200 0 0 1-1.200-1.200v-.6A1.200 1.200 0 0 1 7.600 13z"],
mappin:["M12 3.200a7 7 0 0 1 7 7c0 4.300-3.500 7.700-6.200 10.100a1.200 1.200 0 0 1-1.600 0C8.500 17.900 5 14.500 5 10.200a7 7 0 0 1 7-7z","M12 7.700a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5z"],
gear:["M10.300 4.200a1.800 1.800 0 0 1 3.400 0l.3 1a1.500 1.500 0 0 0 2 .9l1-.5a1.800 1.800 0 0 1 2.400 2.400l-.5 1a1.500 1.500 0 0 0 .9 2l1 .3a1.800 1.800 0 0 1 0 3.400l-1 .3a1.500 1.500 0 0 0-.9 2l.5 1a1.800 1.800 0 0 1-2.400 2.400l-1-.5a1.500 1.500 0 0 0-2 .9l-.3 1a1.800 1.800 0 0 1-3.400 0l-.3-1a1.500 1.500 0 0 0-2-.9l-1 .5A1.800 1.800 0 0 1 4.600 18l.5-1a1.500 1.500 0 0 0-.9-2l-1-.3a1.800 1.800 0 0 1 0-3.400l1-.3a1.500 1.500 0 0 0 .9-2l-.5-1A1.800 1.800 0 0 1 7 5.600l1 .5a1.500 1.500 0 0 0 2-.9z","M12 10.200a2.800 2.800 0 1 1 0 5.600 2.800 2.800 0 0 1 0-5.600z"],
logo:["M9 6.500V6a3 3 0 0 1 6 0v.500M7 6.500h10M7.600 6.500 6 18h12L16.400 6.500M5 21h14M6 18v3M18 18v3","M12 8.800c2.200 2.100 3 3.600 3 4.900a3 3 0 0 1-6 0c0-1.300.8-2.800 3-4.900z"]
};
const ic=(n,c='')=>{const[l,f]=ICONS[n];return `<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${f?`<path class="lit" d="${f}"/>`:''}<path d="${l}"/></svg>`};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const MONTHS=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const DAYS=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const dt=(y,m,d,h=0,mi=0)=>new Date(y,m-1,d,h,mi);
const fdate=d=>`${d.getDate()} ${MONTHS[d.getMonth()]}`;
const fday=d=>`${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`;
const ftime=d=>`${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
const daysBetween=(a,b)=>Math.round((new Date(b.getFullYear(),b.getMonth(),b.getDate())-new Date(a.getFullYear(),a.getMonth(),a.getDate()))/864e5);
const ECD=document.documentElement.dataset.lms==='ecd',BOX=ECD?'lantern-ecd.':'lantern.';
const Cloud={url:'https://qlfehqcdbxacweeekvyn.supabase.co',pub:'sb_publishable_LE2NHw_QwihIcgqZCo_YuA_pJ-nMHIq',key:ECD?null:sessionStorage.getItem('lms.key'),dirty:new Set(),
async call(o,k=this.key){const r=await fetch(this.url+'/functions/v1/lms',{method:'POST',headers:{authorization:'Bearer '+k,'content-type':'application/json'},body:JSON.stringify(o)});if(!r.ok)throw r.status;return r.json()},
async google(){const v=[...crypto.getRandomValues(new Uint8Array(32))].map(x=>x.toString(16).padStart(2,'0')).join(''),h=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v));sessionStorage.setItem('lms.v',v);location.href=this.url+'/auth/v1/authorize?'+new URLSearchParams({provider:'google',redirect_to:location.origin+location.pathname,code_challenge:btoa(String.fromCharCode(...new Uint8Array(h))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=/g,''),code_challenge_method:'s256',prompt:'select_account'})},
async enter(code){const h={apikey:this.pub,'content-type':'application/json'},v=sessionStorage.getItem('lms.v');sessionStorage.removeItem('lms.v');const r=await fetch(this.url+'/auth/v1/token?grant_type=pkce',{method:'POST',headers:h,body:JSON.stringify({auth_code:code,code_verifier:v})});if(!r.ok)throw r.status;const t=(await r.json()).access_token;try{sessionStorage.setItem('lms.key',(await this.call({do:'signin'},t)).token)}finally{await fetch(this.url+'/auth/v1/logout?scope=local',{method:'POST',headers:{...h,authorization:'Bearer '+t}})}},
async load(){const{data}=await this.call({do:'load'});LS.keys().forEach(k=>localStorage.removeItem(NS+k));Object.entries(data).forEach(([k,v])=>localStorage.setItem(NS+k,v))},
mark(k){if(!this.key)return;this.dirty.add(k);clearTimeout(this.t);this.t=setTimeout(()=>this.push(),500)},
async push(){if(this.busy||!this.dirty.size)return;this.busy=true;const l=[...this.dirty].slice(0,20);l.forEach(k=>this.dirty.delete(k));try{await this.call({do:'save',data:Object.fromEntries(l.map(k=>[k,localStorage.getItem(NS+k)]))});this.warn=false}catch(e){if(e===401){this.leave();return}l.forEach(k=>this.dirty.add(k));if(!this.warn){this.warn=true;toast('Not saved yet. Trying again.','alert')}}this.busy=false;if(this.dirty.size)this.t=setTimeout(()=>this.push(),this.warn?5000:0)},
async out(){while(this.dirty.size&&!this.warn){this.busy||await this.push();await new Promise(r=>setTimeout(r,100))}await this.call({do:'signout'}).catch(()=>{});this.leave()},
leave(){LS.keys().forEach(k=>localStorage.removeItem(NS+k));sessionStorage.clear();this.dirty.clear();location.replace(location.pathname)}};
const NS=Cloud.key?'lms.':BOX;
const LS={get:k=>localStorage.getItem(NS+k),set(k,v){localStorage.setItem(NS+k,v);Cloud.mark(k)},del(k){localStorage.removeItem(NS+k);Cloud.mark(k)},keys:()=>Object.keys(localStorage).filter(k=>k.startsWith(NS)).map(k=>k.slice(NS.length))};
addEventListener('beforeunload',e=>{if(Cloud.dirty.size||Cloud.busy)e.preventDefault()});
const store={look:false,off:false,held(){if(this.look&&!this.off){this.off=true;setTimeout(()=>{this.off=false;App.render();if(!$('.toast'))toast('')})}return this.look},get(k,d){try{const v=LS.get(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){if(this.held())return;try{LS.set(k,JSON.stringify(v))}catch(e){}}};
const calm=()=>document.documentElement.classList.contains('calm')||matchMedia('(prefers-reduced-motion: reduce)').matches;

const App={routes:{},acts:{},after:{},nav:[],tabs:[],cfg:{},state:{},
mount(cfg){
this.cfg=cfg;this.nav=cfg.nav;this.tabs=cfg.tabs;
document.body.innerHTML=`<div class="app"><aside class="side" id="side"></aside><div class="main"><header class="top" id="top"></header><main class="page" id="page" tabindex="-1"></main></div></div><nav class="bottom" id="bottom" aria-label="Main"></nav><div class="toasts" id="toasts" aria-live="polite"></div><div class="sr" id="live" aria-live="assertive"></div>`;
this.chrome();
history.scrollRestoration='manual';
const spot=()=>{if((history.state?.y||0)!==scrollY)history.replaceState({y:scrollY},'')};let st;
addEventListener('scroll',()=>{clearTimeout(st);st=setTimeout(spot,150)},{passive:true});
document.addEventListener('click',spot,true);
addEventListener('hashchange',()=>{clearTimeout(st);this.render()});
document.addEventListener('click',e=>{const a=e.target.closest('[data-act]');if(a&&this.acts[a.dataset.act]){this.acts[a.dataset.act](a,e)}});
document.addEventListener('change',e=>{const a=e.target.closest('[data-chg]');if(a&&this.acts[a.dataset.chg])this.acts[a.dataset.chg](a,e)});
document.addEventListener('input',e=>{const a=e.target.closest('[data-inp]');if(a&&this.acts[a.dataset.inp])this.acts[a.dataset.inp](a,e)});
document.addEventListener('keydown',e=>{
if((e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')){e.preventDefault();Guide.ask()}
if(e.key==='Escape'){if($('.scrim'))closeLayer();else if(Guide.on)Guide.stop()}
if(cfg.keys)cfg.keys(e)});
},
chrome(){
const c=this.cfg,cur=this.cur||'home';
const navHtml=items=>items.map(n=>n.sep?`<div class="navlab">${esc(n.sep)}</div>`:`<a class="nav ${this.isOn(n)?'on':''}" href="#${n.hash}" data-g="nav-${n.id}">${ic(n.icon)}<span>${esc(n.label)}</span>${n.badge?`<span class="pill ${n.badgeCls||''}">${n.badge}</span>`:''}</a>`).join('');
const hubs=this.nav.filter(n=>n.tab),at=hubs.find(n=>this.isOn(n))||hubs[0],side=at?this.nav.filter(n=>n.hub===at.id).flatMap((n,i,l)=>n.grp&&n.grp!==l[i-1]?.grp?[{sep:n.grp},n]:[n]):this.nav,sw=at?navHtml(this.nav.filter(n=>n.id==='home'))+(hubs.length>1?`<div class="hubs">${hubs.map(n=>`<a class="${n===at?'on':''}" href="#${n.hash}" data-g="nav-${n.id}" ${n===at?'aria-current="true"':''}>${ic(n.icon)}<span>${esc(n.label)}</span></a>`).join('')}</div>`:''):'';
$('#side').innerHTML=`<div class="brand"><div class="mark">${ic('logo')}</div><div><b>${esc(c.brand)}</b><span>${esc(c.sub)}</span></div></div>${sw}${navHtml(side)}<div class="foot">${c.foot||''}</div>`;
const un=c.unread&&c.unread();
$('#top').innerHTML=`<button class="ask" data-act="ask" data-g="ask">${ic('compass')}<span class="lbl">${esc(c.askLabel||'Where is…?')}</span><kbd>/</kbd></button>${c.find?c.find():''}<div class="who">${c.topExtra?c.topExtra():''}<button class="iconbtn ${un?'ringing':''}" data-act="notifs" aria-label="${un?'New notifications':'Notifications'}" data-g="bell">${ic('bell')}${un?'<span class="dot"></span>':''}</button><button class="iconbtn" data-act="me" aria-label="Account" data-g="me"><span class="av">${esc(c.initials())}</span></button></div>`;
$('#bottom').innerHTML=this.tabs.map(id=>{const n=this.nav.find(x=>x.id===id),on=this.isOn(n);return `<button class="${on?'on':''} ${id==='home'?'hub':''}" data-act="go" data-h="${n.hash}" data-g="nav-${n.id}" ${on?'aria-current="page"':''}><span class="tico">${ic(n.icon)}</span><span class="tl">${esc(n.short||n.label)}</span>${n.badge&&n.badgeCls==='bad'?'<span class="dot"></span>':''}</button>`}).join('')+(this.nav.every(n=>n.sep||n.hub||this.tabs.includes(n.id))?'':`<button data-act="more" data-g="tab-more"><span class="tico">${ic('more')}</span><span class="tl">More</span></button>`);
},
isOn(n){if(!n||n.sep)return false;const b=(this.cur||'home');return n.hash===this.curHash||(n.match||[n.hash]).includes(b)},
render(){
const h=decodeURIComponent(location.hash.slice(1))||'home',was=this.curHash;
if(!this.cfg.motion||was==null||was===h||!document.startViewTransition||calm()){this.draw(h);return}
const card=x=>$$('#page [data-open]').find(e=>e.dataset.open===x),hero=()=>$('#page [data-hero]'),up=card(h),old=up||hero();
if(!old){this.draw(h);$('#page').animate([{opacity:.35,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:180,easing:'ease-out'});return}
old.style.viewTransitionName='open';
const t=document.startViewTransition(()=>{this.draw(h);const n=up?hero():old&&card(was);if(n){n.style.viewTransitionName='open';t.finished.finally(()=>{n.style.viewTransitionName=''})}});
const late=setTimeout(()=>t.skipTransition(),350);t.ready.then(()=>clearTimeout(late),()=>{});t.finished.catch(()=>{})},
draw(h){
const [base,...rest]=h.split('-'),arg=rest.join('-'),fn=this.routes[base]||this.routes.home,same=this.curHash===h;
this.cur=this.routes[base]?base:'home';this.curHash=h;
closeLayer(true);
$('#page').innerHTML=fn(arg);
this.chrome();
document.title=(this.title||this.cfg.brand)+' · '+this.cfg.titleSuffix;
this.cfg.onRender?.();
if(!same)scrollTo({top:history.state?.y||0,behavior:'instant'});
const ab=this.routes[base]?base:'home';if(this.after[ab])this.after[ab](arg);
Guide.refresh();
},
start(h){const top=()=>scrollTo({top:0,behavior:'instant'});history.replaceState(null,'','#'+h);this.draw(h);top();requestAnimationFrame(top)},
go(h){if(location.hash.slice(1)===h)this.render();else location.hash=h}
};
App.acts.go=a=>App.go(a.dataset.h);
const squash=async(f,max=2000,q=.82)=>{const b=await createImageBitmap(f).catch(()=>null);if(!b)return null;const m=Math.min(1,max/Math.max(b.width,b.height)),v=document.createElement('canvas');v.width=Math.round(b.width*m);v.height=Math.round(b.height*m);const g=v.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(b,0,0,v.width,v.height);b.close();const o=await new Promise(k=>v.toBlob(k,'image/webp',q));return{blob:m===1&&o.size>=f.size?f:o,w:v.width,h:v.height}};
const dataUrl=b=>new Promise(k=>{const r=new FileReader();r.onload=()=>k(r.result);r.readAsDataURL(b)});
const FILECAP=50e6;
const Files={
db:()=>new Promise((ok,no)=>{const r=indexedDB.open(ECD?'lantern-ecd-files':'lantern-files',1);r.onupgradeneeded=()=>r.result.createObjectStore('files');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}),
async run(mode,fn){const db=await this.db();try{return await new Promise((ok,no)=>{const t=db.transaction('files',mode),r=fn(t.objectStore('files'));t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>no(t.error)})}finally{db.close()}},
async put(f,mb=20){const n=f.name;if(/^image\//.test(f.type))f=(await squash(f))?.blob||f;if(f.size>mb*1e6){toast(`Files up to ${mb} MB`,'alert');return null}if(!Cloud.key&&await this.used()+f.size>FILECAP){toast('The demo is full. Remove some files first.','alert');return null}const id=(Cloud.key?'f':'d')+Date.now().toString(36)+Math.random().toString(36).slice(2,6);try{await this.run('readwrite',s=>s.put(f,id))}catch(e){toast('This device has no space for that file','alert');return null}return{id,n:f.name||n.replace(/\.\w+$/,''),t:f.type,kb:Math.max(1,Math.round(f.size/1024))}},
wipe(){return this.run('readwrite',s=>s.clear())},
async used(){return(await this.run('readonly',s=>s.getAll())).reduce((n,b)=>n+b.size,0)},
async sweep(){const t=Object.values(localStorage).join(' '),old=Date.now()-864e5,l=(await this.run('readonly',s=>s.getAllKeys())).filter(k=>k[0]==='d'&&parseInt(k.slice(1,9),36)<old&&!t.includes(k));if(l.length)await this.run('readwrite',s=>{l.forEach(k=>s.delete(k));return{}})}};
const fsize=f=>f.p?f.p+(f.p===1?' page':' pages'):f.kb>1024?(f.kb/1024).toFixed(1)+' MB':f.kb+' KB';
const fileB=(f,l='Open')=>f?`<button type="button" class="btn sm" data-act="openfile" data-f="${esc(JSON.stringify(f))}">${ic('file','sm')} ${l}</button>`:'';
const showFile=async(f,box)=>{if(f.u){box.innerHTML=`<div class="fpages">${Array.from({length:f.p},(_,i)=>`<img src="${f.u}-${i+1}.webp" alt="${esc(f.n)}, page ${i+1}" loading="lazy">`).join('')}</div>${f.t==='application/pdf'?`<div class="btnrow fdl"><a class="btn sm" href="${f.u}.pdf" target="_blank" rel="noopener">${ic('file','sm')} Open the PDF</a><a class="btn sm" href="${f.u}.pdf" download="${esc(f.n)}.pdf">${ic('download','sm')} Download</a></div>`:''}`;return}const b=await Files.run('readonly',s=>s.get(f.id)).catch(()=>null);if(!b){box.innerHTML='<p class="muted">This file is on another device</p>';return}const u=URL.createObjectURL(b);
box.innerHTML=/^image\/(png|jpe?g|webp|gif)$/.test(f.t)?`<img src="${u}" alt="${esc(f.n)}">`:/^video\//.test(f.t)?`<video src="${u}" controls playsinline></video>`:f.t==='application/pdf'?`<iframe src="${u}" title="${esc(f.n)}"></iframe><div class="btnrow fdl"><a class="btn sm" href="${u}" download="${esc(f.n)}.pdf">${ic('download','sm')} Download</a></div>`:`<a class="btn pri" href="${u}" download="${esc(f.n)}">${ic('download','sm')} Download</a>`};
const camera=done=>{const el=modal(`${dlgHead('Take a photo')}<div class="cam"><video autoplay playsinline muted></video><p class="muted" hidden></p></div><div class="camb"><button class="iconbtn" id="camf" aria-label="Turn the camera around">${ic('refresh')}</button><button class="snapb" id="cams" aria-label="Take the photo" disabled></button><button class="btn pri" id="camd" hidden>Done</button></div>`,{wide:true}),v=$('video',el),n=$('p',el);let st=null,face='environment',took=[];
const stop=()=>st?.getTracks().forEach(t=>t.stop()),go=async()=>{stop();try{st=await navigator.mediaDevices.getUserMedia({video:{facingMode:face,width:{ideal:1920}},audio:false});if(!el.isConnected){stop();return}v.srcObject=st;$('#cams',el).disabled=false}catch(e){v.hidden=true;n.hidden=false;n.textContent='The camera is blocked or missing. Allow it in your browser, or choose a photo instead.'}};
const gone=new MutationObserver(()=>{if(!el.isConnected){stop();gone.disconnect()}});gone.observe(document.body,{childList:true});
$('#camf',el).onclick=()=>{face=face==='user'?'environment':'user';go()};
$('#cams',el).onclick=async()=>{const c=document.createElement('canvas');c.width=v.videoWidth;c.height=v.videoHeight;c.getContext('2d').drawImage(v,0,0);const b=await new Promise(k=>c.toBlob(k,'image/jpeg',.9));took.push(new File([b],`Photo ${took.length+1}.jpg`,{type:'image/jpeg'}));$('.cam',el).classList.remove('snap');void v.offsetWidth;$('.cam',el).classList.add('snap');const d=$('#camd',el);d.hidden=false;d.textContent=`Use ${took.length} ${took.length===1?'photo':'photos'}`};
$('#camd',el).onclick=()=>{stop();closeLayer(true);done(took)};go()};
const capAt={};
const slideCap=()=>$$('.ftabs[data-cap]').forEach(w=>{if($('.fcap',w))return;const on=$('button.on',w),c=document.createElement('i'),k=w.dataset.cap,was=capAt[k],put=(x,z)=>{c.style.left=x+'px';c.style.width=z+'px'};if(!on)return;c.className='fcap';w.prepend(c);const x=on.offsetLeft,z=on.offsetWidth;if(was&&!calm()&&(was[0]!==x)){put(...was);void c.offsetWidth;c.classList.add('go')}put(x,z);Object.keys(capAt).forEach(y=>delete capAt[y]);capAt[k]=[x,z]});
new MutationObserver(slideCap).observe(document.body,{childList:true,subtree:true});
addEventListener('resize',()=>$$('.fcap').forEach(c=>{const on=$('button.on',c.parentElement);c.classList.remove('go');c.style.left=on.offsetLeft+'px';c.style.width=on.offsetWidth+'px'}));
App.acts.openfile=a=>{const f=JSON.parse(a.dataset.f),el=modal(`${dlgHead(f.n,fsize(f))}<div class="fview"></div>`,{wide:true});showFile(f,$('.fview',el))};
App.acts.ask=()=>Guide.ask();
App.acts.close=()=>closeLayer();
App.acts.more=()=>{const items=App.nav.filter(n=>!n.sep&&!App.tabs.includes(n.id));sheet(`<div class="list">${items.map(n=>`<button class="row" data-act="go" data-h="${n.hash}" data-g="nav-${n.id}"><span class="tile">${ic(n.icon)}</span><span class="grow t">${esc(n.label)}</span>${n.badge?`<span class="pill ${n.badgeCls||''}">${n.badge}</span>`:''}${ic('right','sm')}</button>`).join('')}</div>`)};

function toast(m,icn='check'){if(store.look){m='Only looking. Nothing was saved.';icn='eye'}const t=document.createElement('div');t.className='toast';t.innerHTML=ic(icn,'sm')+`<span>${esc(m)}</span>`;$('#toasts').append(t);setTimeout(()=>t.remove(),3200)}
function announce(m){const l=$('#live');if(l){l.textContent='';setTimeout(()=>l.textContent=m,30)}}
function closeLayer(now){$$('.scrim,.sheet,.drawer').forEach(x=>{if(now||calm()){x.remove();return}x.classList.remove('in');setTimeout(()=>x.remove(),200)});if(App.onClose){const f=App.onClose;App.onClose=null;f()}}
function layer(cls,html,opt={}){
closeLayer(true);
const s=document.createElement('div');s.className='scrim';let on;s.addEventListener('pointerdown',e=>{on=e.target===s});s.addEventListener('click',e=>{if(on&&e.target===s)closeLayer()});
let el;
if(cls==='dlg'){el=document.createElement('div');el.className='dlg'+(opt.wide?' wide':'')+(opt.cls?' '+opt.cls:'');el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.innerHTML=html;s.append(el);document.body.append(s)}
else{el=document.createElement('div');el.className=cls;el.setAttribute('role','dialog');el.innerHTML=(cls==='sheet'?'<div class="grab"></div>':'')+html;s.style.background='rgba(8,12,10,.3)';document.body.append(s,el)}
requestAnimationFrame(()=>{s.classList.add('in');el.classList.add('in');const f=el.querySelector('[autofocus]')||el.querySelector('input,textarea,button');f&&f.focus({preventScroll:true});Guide.refresh()});
el.addEventListener('click',e=>{if(e.target.closest('[data-act="go"]'))setTimeout(()=>closeLayer(),0)});
return el}
const modal=(h,o)=>layer('dlg',h,o);
const sheet=h=>layer('sheet',h);
const drawer=h=>layer('drawer',h);
const dlgHead=(t,sub)=>`<div class="dh"><div><h2>${esc(t)}</h2>${sub?`<p class="muted small" style="margin-top:4px">${esc(sub)}</p>`:''}</div><button class="iconbtn" data-act="close" aria-label="Close">${ic('x')}</button></div>`;

let AI=null;
if(window.claude&&window.claude.use){window.claude.use('sample').then(s=>{AI=s}).catch(()=>{})}

const STOP=new Set('where can i find my the is a an how do to see what show me get it for of in on at please where\'s whats what\'s does should am we our you your which page tab button go open check look view there are want need'.split(' '));
const norm=s=>s.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9 ]+/g,' ').split(/\s+/).filter(w=>w&&!STOP.has(w));
const stem=w=>w.replace(/(ings|ing|es|s)$/,'');

document.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.target.matches('textarea.grow')){e.preventDefault();e.target.form.requestSubmit()}});
const Guide={on:false,dests:[],ctx:[],log:[],
setup(dests,ctx,examples){this.dests=dests;this.ctx=ctx||[];this.examples=examples||[]},
match(q){
const toks=norm(q).map(stem);const tset=new Set(toks);
let ctx=null;for(const c of this.ctx){if(c.names.some(n=>norm(n).map(stem).every(t=>tset.has(t)))){ctx=c.id;break}}
const res=this.dests.map(d=>{let best=0;for(const p of d.phrases){const pt=norm(p).map(stem);if(!pt.length)continue;const hit=pt.filter(t=>tset.has(t)).length;const sc=hit/pt.length+(hit===pt.length?0.25:0)+(hit?hit*0.04:0);if(sc>best)best=sc}return{d,sc:best}}).filter(r=>r.sc>0).sort((a,b)=>b.sc-a.sc);
return{res,ctx}},
ask(prefill){
const ex=this.examples;
const el=modal(`${dlgHead('Where is…?')}<form class="askbox" id="askf">${ic('compass')}<textarea class="grow" rows="1" id="askq" placeholder="e.g. my maths mark" aria-label="What are you looking for?" autofocus enterkeyhint="search">${esc(prefill||'')}</textarea><button class="btn sm gold" type="submit">Ask</button></form><div id="askout"></div><div class="sugg" id="asksugg"><p class="xs faint" style="padding:0 8px 4px">Try asking</p>${ex.map(x=>`<button type="button" data-ex="${esc(x)}">${ic('search','sm')}<span>${esc(x)}</span></button>`).join('')}</div>`);
el.querySelector('#askf').addEventListener('submit',e=>{e.preventDefault();this.answer(el.querySelector('#askq').value)});
el.querySelectorAll('[data-ex]').forEach(b=>b.addEventListener('click',()=>{el.querySelector('#askq').value=b.dataset.ex;this.answer(b.dataset.ex)}));
if(prefill)this.answer(prefill)},
async answer(q){
q=q.trim();if(!q)return;
const out=$('#askout'),sug=$('#asksugg');if(sug)sug.style.display='none';
const{res,ctx}=this.match(q);
this.log.unshift(q);
if(res.length&&res[0].sc>=0.55){this.show(res[0].d,ctx,res.slice(1,3).map(r=>r.d));return}
if(AI){out.innerHTML=`<div class="ans"><p class="muted">${ic('spark','sm')} Reading your question…</p></div>`;
try{const v=await AI.json(`You route questions inside a learning platform. Pick the ONE destination that answers the question, from this list only. Reply as JSON {"id": string|null, "context": string|null}. Use null id if nothing fits. context is one of the course ids if the question names a course, else null.\nDestinations:\n${this.dests.map(d=>`${d.id}: ${d.title}`).join('\n')}\nCourse ids: ${this.ctx.map(c=>c.id+' ('+c.names.join(', ')+')').join('; ')}\nQuestion: ${q}`,{modelTier:'quick'});
const d=v&&this.dests.find(x=>x.id===v.id);if(d){this.show(d,v.context||ctx,[],true);return}}catch(e){}}
out.innerHTML=`<div class="ans"><p><b>No exact match. Closest:</b></p><div class="sugg" style="margin:0">${(res.length?res.slice(0,3).map(r=>r.d):this.dests.slice(0,3)).map(d=>`<button type="button" data-dest="${d.id}">${ic('compass','sm')}<span>${esc(d.title)}</span></button>`).join('')}</div></div>`;
out.querySelectorAll('[data-dest]').forEach(b=>b.addEventListener('click',()=>this.show(this.dests.find(d=>d.id===b.dataset.dest),ctx)))},
show(d,ctx,alts=[],viaAI){
const out=$('#askout');if(!out)return;
const c=d.needs?(ctx||d.defaultCtx&&d.defaultCtx()):null;
const steps=d.steps(c);
out.innerHTML=`<div class="ans"><div><p class="xs faint">${viaAI?ic('spark','sm')+' Matched by AI':'Found it'}</p><h3 style="margin-top:2px">${esc(d.title)}</h3>${d.note?`<p class="muted small" style="margin-top:4px">${esc(d.note(c))}</p>`:''}</div><div class="route">${steps.map((s,i)=>`${i?ic('right','sm'):''}<span>${esc(s.name)}</span>`).join('')}</div>${d.needs?`<div class="chips">${this.ctx.filter(x=>!x.hide).map(x=>`<button type="button" class="chip ${x.id===c?'on':''}" data-c="${x.id}">${esc(x.short)}</button>`).join('')}</div>`:''}<div class="btnrow"><button class="btn gold" type="button" id="gp-show">${ic('compass','sm')} Show me the way</button></div></div>${alts.length?`<p class="xs faint" style="margin-top:12px">Or did you mean</p><div class="sugg" style="margin-top:2px">${alts.map(a=>`<button type="button" data-dest="${a.id}">${ic('compass','sm')}<span>${esc(a.title)}</span></button>`).join('')}</div>`:''}`;
out.querySelector('#gp-show').addEventListener('click',()=>{closeLayer(true);this.run(d,c)});
out.querySelectorAll('[data-c]').forEach(b=>b.addEventListener('click',()=>this.show(d,b.dataset.c,alts,viaAI)));
out.querySelectorAll('[data-dest]').forEach(b=>b.addEventListener('click',()=>this.show(this.dests.find(x=>x.id===b.dataset.dest),ctx)))},
run(d,c){
App.cfg.onGuide?.();
if(location.hash.slice(1)!==(d.start||'home')&&d.start!==false){App.go(d.start||'home')}
this.steps=d.steps(c);this.i=0;this.on=true;this.dest=d;this.ctxId=c;
if(!this.ring){this.ring=document.createElement('div');this.ring.className='gp-ring';this.tip=document.createElement('div');this.tip.className='gp-tip';this.tip.setAttribute('role','status');document.body.append(this.ring,this.tip);
document.addEventListener('click',e=>this.onClick(e),true)}
this.ring.style.display=this.tip.style.display='';
this.tries=0;setTimeout(()=>this.refresh(),120);this.loop()},
find(g){return $$(`[data-g="${g}"]`).find(el=>{const r=el.getBoundingClientRect();return r.width>0&&r.height>0&&r.top<innerHeight+2000&&getComputedStyle(el).visibility!=='hidden'})},
refresh(){
if(!this.on)return;
const s=this.steps[this.i];if(!s){this.stop();return}
let el=this.find(s.g),via=false;
if(!el&&/^nav-/.test(s.g)){const h=App.nav.find(n=>'nav-'+n.id===s.g)?.hub;el=this.find(h?'nav-'+h:'tab-more');via=h||'more';if(el&&$('.sheet'))el=null}
if(!el){this.el=null;this.ring.style.display=this.tip.style.display='none';if(this.tries++<25){clearTimeout(this.rt);this.rt=setTimeout(()=>this.refresh(),80)}else{this.stop();toast('Guide stopped. Ask again any time.','compass')}return}
 this.ring.style.display=this.tip.style.display='';
this.tries=0;this.el=el;this.via=via;
const last=this.i===this.steps.length-1;
el.scrollIntoView({block:'center',behavior:calm()?'auto':'smooth'});
const say=via?'Open '+{more:'More',edit:'Edit',stats:'Stats'}[via]:s.say;
this.tip.innerHTML=`<div><span class="gp-step">${last?'Here it is':`Step ${this.i+1} of ${this.steps.length-1}`}</span>${s.html?s.html:esc(say)}</div><button aria-label="${last?'Done':'Stop guide'}" data-gp="stop">${ic(last?'check':'x','sm')}</button>`;
this.tip.querySelector('[data-gp]').onclick=()=>this.stop();
announce((last?'Here it is. ':`Step ${this.i+1}: `)+say);
this.ring.style.animation='none';void this.ring.offsetWidth;this.ring.style.animation='';
const a=this.ring.cloneNode(false);this.ring.replaceWith(a);this.ring=a;
if(last){el.classList.add('gp-glow');clearTimeout(this.et);this.et=setTimeout(()=>{el.classList.remove('gp-glow');this.stop()},7000)}
else if(!el.matches('input,textarea,select'))el.focus({preventScroll:true})},
onClick(e){
if(!this.on||!this.el)return;
if(e.target.closest('.gp-tip'))return;
if(this.i===this.steps.length-1&&!this.via){this.stop();return}
if(this.el.contains(e.target)){if(!this.via){this.i++;this.el=null}clearTimeout(this.rt);this.rt=setTimeout(()=>this.refresh(),180)}},
loop(){
cancelAnimationFrame(this.raf);if(!this.on)return;
const el=this.el;
if(el&&el.isConnected){const r=el.getBoundingClientRect(),p=6;
Object.assign(this.ring.style,{top:r.top-p+'px',left:r.left-p+'px',width:r.width+2*p+'px',height:r.height+2*p+'px'});
const tw=this.tip.offsetWidth,th=this.tip.offsetHeight;let top=r.bottom+14;if(top+th>innerHeight-70)top=r.top-th-14;if(top<8)top=Math.min(innerHeight-th-80,r.bottom+14);
let left=Math.max(12,Math.min(r.left+r.width/2-tw/2,innerWidth-tw-12));
this.tip.style.top=top+'px';this.tip.style.left=left+'px'}
else if(el&&!el.isConnected){this.el=null;if(this.i>=this.steps.length-1)this.stop();else this.refresh()}
this.raf=requestAnimationFrame(()=>this.loop())},
stop(){this.on=false;this.el=null;clearTimeout(this.et);if(this.ring){this.ring.style.display='none';this.tip.style.display='none'}$$('.gp-glow').forEach(e=>e.classList.remove('gp-glow'))}
};

const art=(shape=0)=>{const pats=['<circle cx="85%" cy="20%" r="70" fill="#fff"/><circle cx="70%" cy="110%" r="50" fill="#fff"/>','<path d="M0 92 L120 20 L240 92Z M180 92 L300 0 L420 92Z" fill="#fff"/>','<rect x="60%" y="-20" width="90" height="90" rx="18" transform="rotate(20)" fill="#fff"/><rect x="80%" y="40" width="60" height="60" rx="14" fill="#fff"/>','<path d="M0 60 Q 80 10 160 60 T 320 60 T 480 60 V100 H0Z" fill="#fff"/>'];return `<svg class="pat" viewBox="0 0 400 92" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${pats[shape%pats.length]}</svg>`};
const cover=(hue,code,shape=0)=>`<div class="cover" style="background:${hue}">${art(shape)}<b>${esc(code)}</b></div>`;
const ring=(p,label,cls='',c)=>`<div class="ring ${cls}" style="--p:${Math.max(0,Math.min(100,p))}${c?`;--c:${c}`:''}" role="img" aria-label="${esc(label||p+'%')}"><b>${esc(label??Math.round(p)+'%')}</b></div>`;
const bar=(p,c)=>`<div class="bar" role="img" aria-label="${Math.round(p)}%"><i style="width:${Math.max(0,Math.min(100,p))}%${c?`;background:${c}`:''}"></i></div>`;
