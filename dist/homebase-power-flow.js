/* homebase-power-flow – Home-Assistant-Karte: Haus mit PV-Teilanlagen, Speicher und Netz */
const VERSION = "0.8.0";
const DEFAULT_SVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 660 722\">\n<style>.ew-1,.ew-2,.ew-3{stop-color:#a08c78}.es-1,.es-2,.es-3{stop-color:#b5a18c}.ew-3,.es-3{stop-opacity:0}\n.akku-box .side-s{fill:#2b333d}.akku-box .side-w{fill:#1e252d}.akku-box .side-t{fill:#46515e}.akku-pol{fill:#1e252d}\n.akku-rand{fill:none;stroke:#1e252d;stroke-width:2;stroke-linejoin:round;transition:stroke .4s}.akku.entladen .akku-rand{stroke:var(--hpf-warn);stroke-width:3}\n.seg-leer{fill:#414c59}\n.cellar-back{fill:#bcc3cb}.cellar-floor{fill:#a4abb4}.cellar-east{fill:#adb4bd}\n:host(.dark) .cellar-back{fill:#59626d}:host(.dark) .cellar-floor{fill:#48505a}:host(.dark) .cellar-east{fill:#505963}\n:host(.dark) .akku-box .side-s{fill:#1a2027}:host(.dark) .akku-box .side-w{fill:#12171c}:host(.dark) .akku-box .side-t{fill:#39434e}:host(.dark) .akku-pol,:host(.dark) .akku-rand{fill:#12171c}:host(.dark) .akku-rand{fill:none;stroke:#0e1216}:host(.dark) .seg-leer{fill:#323b46}\n:host(.dark) .akku.entladen .akku-rand{stroke:var(--hpf-warn)}\n.humus-w{fill:#6b5846}.humus-s{fill:#7d6853}.stone{fill:#d3c7b8;opacity:.75}\n:host(.dark) .ew-1,:host(.dark) .ew-2,:host(.dark) .ew-3{stop-color:#5f5245}:host(.dark) .es-1,:host(.dark) .es-2,:host(.dark) .es-3{stop-color:#6f6052}\n:host(.dark) .humus-w{fill:#40352b}:host(.dark) .humus-s{fill:#4c4034}:host(.dark) .stone{fill:#8f8273}\n.trim{fill:#f7f8f9}.white-w{fill:#dfe1e4}.white-s{fill:#f1f2f4}.grey-w{fill:#b1aeb3}.grey-s{fill:#c3c0c4}.yellow{fill:#e6d968}\n.glass{fill:#4a5561}.blind{fill:#a9b0b7}.tiles{fill:#3f4247}.fascia{fill:#2b3035}.fascia2{fill:#aeb3b5}.flash{fill:#77827f}\n.collector{fill:#a7adb5;stroke:#e3e6e9;stroke-width:1.4}.leg{fill:none;stroke:#23272b;stroke-width:1.6}.deck{fill:#b9aa98}.wood{fill:#5b463b}.wood-w{fill:#45352d}.post{fill:none;stroke:#b9bec0;stroke-width:4.5}\n.chim .side-w{fill:#8b9693}.chim .side-s{fill:#a9b3b0}.chim .side-t{fill:#6d7775}.netz circle{fill:#f4f5f7;stroke:#4d5866;stroke-width:2}.netz path{fill:#2b3542}.pipe{fill:none;stroke:#3b4147;stroke-width:3}\n:host(.dark) .trim{fill:#d5dade}\n:host(.dark) .white-w{fill:#98a1ab}\n:host(.dark) .white-s{fill:#b4bcc5}\n:host(.dark) .grey-w{fill:#7b828c}\n:host(.dark) .grey-s{fill:#8d949e}\n:host(.dark) .yellow{fill:#cdbf58}\n:host(.dark) .glass{fill:#2c3642}\n:host(.dark) .blind{fill:#858d96}\n:host(.dark) .tiles{fill:#4b515a}\n:host(.dark) .fascia{fill:#6a727c}\n:host(.dark) .fascia2{fill:#969ea6}\n:host(.dark) .collector{fill:#8a929c;stroke:#bcc3ca}\n:host(.dark) .netz circle{fill:#1b222b;stroke:#aab3be}:host(.dark) .netz path{fill:#e6eaef}\n:host(.dark) .deck{fill:#94887a}\n:host(.dark) .wood{fill:#76594a}\n:host(.dark) .wood-w{fill:#5e473b}\n:host(.dark) .post{stroke:#a3aab1}</style>\n<defs><clipPath id=\"hpf-keller\"><polygon points=\"318.6,686.8 549.2,591.4 549.2,505.3 318.6,600.7\"/></clipPath></defs><g id=\"scene\">\n<polygon class=\"grass\" points=\"290.9,601.5 650.6,452.7 367.3,346 7.6,494.9\"/>\n<defs><linearGradient id=\"hpf-ew\" gradientUnits=\"userSpaceOnUse\" x1=\"7.6\" y1=\"494.9\" x2=\"-29.3\" y2=\"592.7\"><stop offset=\"0\" class=\"ew-1\"/><stop offset=\".45\" class=\"ew-2\"/><stop offset=\"1\" class=\"ew-3\"/></linearGradient></defs>\n<polygon fill=\"url(#hpf-ew)\" points=\"7.6,494.9 290.9,601.5 290.9,713.3 7.6,606.6\"/>\n<polygon class=\"humus-w\" points=\"7.6,494.9 290.9,601.5 290.9,611.2 7.6,504.5\"/>\n<defs><linearGradient id=\"hpf-es\" gradientUnits=\"userSpaceOnUse\" x1=\"290.9\" y1=\"601.5\" x2=\"330.4\" y2=\"697\"><stop offset=\"0\" class=\"es-1\"/><stop offset=\".45\" class=\"es-2\"/><stop offset=\"1\" class=\"es-3\"/></linearGradient></defs>\n<polygon fill=\"url(#hpf-es)\" points=\"290.9,601.5 650.6,452.7 650.6,564.5 290.9,713.3\"/>\n<polygon class=\"humus-s\" points=\"290.9,601.5 650.6,452.7 650.6,462.4 290.9,611.2\"/>\n<ellipse class=\"stone\" cx=\"63.4\" cy=\"567.2\" rx=\"5\" ry=\"3\"/>\n<ellipse class=\"stone\" cx=\"74.1\" cy=\"580.3\" rx=\"3\" ry=\"2\"/>\n<ellipse class=\"stone\" cx=\"192.2\" cy=\"609.7\" rx=\"4\" ry=\"2.6\"/>\n<ellipse class=\"stone\" cx=\"235.1\" cy=\"644\" rx=\"5.5\" ry=\"3.4\"/>\n<ellipse class=\"stone\" cx=\"250.2\" cy=\"639.1\" rx=\"3\" ry=\"2\"/>\n<ellipse class=\"stone\" cx=\"218\" cy=\"592.2\" rx=\"3\" ry=\"1.8\"/>\n<ellipse class=\"stone\" cx=\"574.5\" cy=\"508.4\" rx=\"4\" ry=\"2.6\"/>\n<ellipse class=\"stone\" cx=\"593\" cy=\"524.9\" rx=\"5.5\" ry=\"3.4\"/>\n<ellipse class=\"stone\" cx=\"609.1\" cy=\"512.2\" rx=\"3\" ry=\"2\"/>\n<ellipse class=\"stone\" cx=\"629.9\" cy=\"484\" rx=\"3.5\" ry=\"2.2\"/>\n<ellipse class=\"stone\" cx=\"572.2\" cy=\"548.6\" rx=\"3\" ry=\"2\"/>\n<polygon class=\"cellar-frame\" points=\"314,694.7 553.8,595.5 553.8,492.8 314,592\"/>\n<g clip-path=\"url(#hpf-keller)\">\n<polygon class=\"cellar-back\" points=\"318.6,686.8 549.2,591.4 549.2,505.3 318.6,600.7\"/>\n<polygon class=\"cellar-floor\" points=\"318.6,686.8 549.2,591.4 495.5,571.2 264.9,666.6\"/>\n<polygon class=\"cellar-east\" points=\"549.2,591.4 495.5,571.2 495.5,474.5 549.2,494.7\"/>\n</g>\n<g id=\"soc\" class=\"akku\">\n<g class=\"akku-box\">\n<polygon class=\"side-w\" points=\"331.6,677.4 322.6,674 322.6,623.2 331.6,626.6\"/>\n<polygon class=\"side-s\" points=\"331.6,677.4 411.1,644.5 411.1,593.7 331.6,626.6\"/>\n<polygon class=\"side-t\" points=\"331.6,626.6 411.1,593.7 402.1,590.3 322.6,623.2\"/>\n</g>\n<polygon class=\"akku-pol\" points=\"411.1,628.5 414.4,627.1 414.4,609 411.1,610.3\"/>\n<polygon class=\"akku-rand\" points=\"331.6,677.4 411.1,644.5 411.1,593.7 331.6,626.6\"/>\n<polygon class=\"seg-leer\" points=\"335.5,670.6 348,665.5 348,625 335.5,630.1\"/>\n<polygon id=\"soc-1\" class=\"seg\" points=\"335.5,670.6 348,665.5 348,625 335.5,630.1\"/>\n<polygon class=\"seg-leer\" points=\"350.3,664.5 362.8,659.3 362.8,618.9 350.3,624\"/>\n<polygon id=\"soc-2\" class=\"seg\" points=\"350.3,664.5 362.8,659.3 362.8,618.9 350.3,624\"/>\n<polygon class=\"seg-leer\" points=\"365.1,658.4 377.6,653.2 377.6,612.7 365.1,617.9\"/>\n<polygon id=\"soc-3\" class=\"seg\" points=\"365.1,658.4 377.6,653.2 377.6,612.7 365.1,617.9\"/>\n<polygon class=\"seg-leer\" points=\"379.9,652.3 392.4,647.1 392.4,606.6 379.9,611.8\"/>\n<polygon id=\"soc-4\" class=\"seg\" points=\"379.9,652.3 392.4,647.1 392.4,606.6 379.9,611.8\"/>\n<polygon class=\"seg-leer\" points=\"394.7,646.1 407.2,641 407.2,600.5 394.7,605.7\"/>\n<polygon id=\"soc-5\" class=\"seg\" points=\"394.7,646.1 407.2,641 407.2,600.5 394.7,605.7\"/>\n<text id=\"soc-text\" x=\"456.9\" y=\"612.3\"></text></g>\n<g class=\"inverter\">\n<polygon class=\"side-w\" points=\"411.3,590.4 404.9,588 404.9,560.8 411.3,563.3\"/>\n<polygon class=\"side-s\" points=\"411.3,590.4 441.3,578 441.3,550.9 411.3,563.3\"/>\n<polygon class=\"side-t\" points=\"411.3,563.3 441.3,550.9 434.8,548.4 404.9,560.8\"/>\n</g>\n<g class=\"netz\" transform=\"translate(31.2 527.3)\"><circle r=\"16\"/><path d=\"M2.5 -10L-6 2H-0.5L-2.5 10L6 -2H0.5Z\"/></g>\n<polygon class=\"yellow\" points=\"403.3,463.4 437.9,449.1 437.9,92.8 403.3,107.1\"/>\n<polygon class=\"deck\" points=\"493.4,385.1 613.3,335.5 531.8,304.8 411.9,354.4\"/>\n<polygon class=\"wood\" points=\"446.4,340.1 531.8,304.8 531.8,259.1 446.4,294.4\"/>\n<polygon class=\"wood-w\" points=\"660.5,353.3 531.8,304.8 531.8,259.1 660.5,307.6\"/>\n<polygon class=\"yellow\" points=\"198.1,194.4 437.9,95.1 437.9,33.1 198.1,132.3\"/>\n<polygon class=\"trim\" points=\"226.9,168.7 277.6,147.7 277.6,114.5 226.9,135.5\"/>\n<polygon class=\"glass\" points=\"230.4,162.8 274.2,144.6 274.2,120.5 230.4,138.6\"/>\n<polygon class=\"trim\" points=\"298.4,139.1 323.7,128.6 323.7,95.4 298.4,105.9\"/>\n<polygon class=\"glass\" points=\"301.8,133.2 320.3,125.5 320.3,101.4 301.8,109\"/>\n<polygon class=\"trim\" points=\"353.7,116.2 397.5,98.1 397.5,64.9 353.7,83\"/>\n<polygon class=\"glass\" points=\"357.2,110.3 394.1,95 394.1,70.8 357.2,86.1\"/>\n<polygon class=\"grey-w\" points=\"314,357.9 41.4,255.3 41.4,190.7 198.1,126.2 198.1,192 314,298.3\"/>\n<polygon class=\"white-w\" points=\"314,592 41.4,489.4 41.4,255.3 314,357.9\"/>\n<polygon class=\"trim\" points=\"91.8,255.2 59.6,243.1 59.6,208.6 91.8,220.7\"/>\n<polygon class=\"glass\" points=\"88.6,248.3 62.9,238.6 62.9,214.3 88.6,224\"/>\n<polygon class=\"trim\" points=\"130.5,241.3 104.7,231.6 104.7,189.3 130.5,199\"/>\n<polygon class=\"glass\" points=\"127.3,235.5 107.9,228.3 107.9,195 127.3,202.3\"/>\n<polygon class=\"trim\" points=\"167,255 139.1,244.5 139.1,202.2 167,212.7\"/>\n<polygon class=\"glass\" points=\"163.7,249.3 142.3,241.2 142.3,208 163.7,216\"/>\n<polygon class=\"trim\" points=\"94,320.7 66.1,310.2 66.1,268.4 94,278.9\"/>\n<polygon class=\"glass\" points=\"90.8,313.8 69.3,305.7 69.3,275.3 90.8,283.4\"/>\n<polygon class=\"trim\" points=\"132.6,350.5 109,341.6 109,288.3 132.6,297.2\"/>\n<polygon class=\"glass\" points=\"129.4,343.6 112.2,337.1 112.2,295.2 129.4,301.7\"/>\n<polygon class=\"trim\" points=\"171.3,365.1 143.4,354.6 143.4,301.3 171.3,311.8\"/>\n<polygon class=\"glass\" points=\"168,358.1 146.6,350.1 146.6,308.2 168,316.3\"/>\n<polygon class=\"trim\" points=\"132.6,468.5 109,459.6 109,402.5 132.6,411.4\"/>\n<polygon class=\"glass\" points=\"129.4,461.6 112.2,455.1 112.2,409.4 129.4,415.9\"/>\n<polygon class=\"trim\" points=\"171.3,483.1 143.4,472.6 143.4,415.5 171.3,426\"/>\n<polygon class=\"glass\" points=\"168,476.1 146.6,468.1 146.6,422.4 168,430.5\"/>\n<polygon class=\"trim\" points=\"270,524 237.8,511.9 237.8,451 270,463.1\"/>\n<polygon class=\"glass\" points=\"266.8,517.1 241,507.4 241,457.9 266.8,467.6\"/>\n<polygon class=\"trim\" points=\"242.1,290.9 214.2,280.4 214.2,244.1 242.1,254.6\"/>\n<polygon class=\"glass\" points=\"238.9,285.1 217.4,277 217.4,249.8 238.9,257.9\"/>\n<polygon class=\"trim\" points=\"270,409.8 237.8,397.7 237.8,340.6 270,352.8\"/>\n<polygon class=\"glass\" points=\"266.8,402.9 241,393.2 241,347.6 266.8,357.3\"/>\n<polygon class=\"white-s\" points=\"394.3,538.4 493.4,497.4 493.4,263.3 394.3,304.3\"/>\n<polygon class=\"grey-s\" points=\"394.3,304.3 493.4,263.3 493.4,199.2 394.3,240.2\"/>\n<polygon class=\"trim\" points=\"430,361.9 476.1,342.8 476.1,289.5 430,308.6\"/>\n<polygon class=\"glass\" points=\"433.5,354.7 472.7,338.5 472.7,296.6 433.5,312.8\"/>\n<polygon class=\"trim\" points=\"430,491.3 476.1,472.2 476.1,411.3 430,430.4\"/>\n<polygon class=\"glass\" points=\"433.5,484.1 472.7,467.9 472.7,418.4 433.5,434.7\"/>\n<polygon class=\"deck\" points=\"469.2,432.5 660.5,353.3 613.3,335.5 422,414.7\"/>\n<polygon class=\"white-s\" points=\"314,592 447.7,536.7 447.7,302.6 314,357.9\"/>\n<polygon class=\"grey-s\" points=\"314,357.9 447.7,302.6 447.7,243 314,298.3\"/>\n<polygon class=\"trim\" points=\"362.4,417.8 409.7,398.2 409.7,337.3 362.4,356.9\"/>\n<polygon class=\"glass\" points=\"365.9,410.7 406.2,394 406.2,344.5 365.9,361.2\"/>\n<polygon class=\"trim\" points=\"362.4,532 409.7,512.4 409.7,451.5 362.4,471.1\"/>\n<polygon class=\"glass\" points=\"365.9,524.9 406.2,508.2 406.2,458.7 365.9,475.4\"/>\n<polygon class=\"fascia\" points=\"201.4,133.3 471.2,21.7 471.2,13.2 201.4,124.9\"/>\n<polygon class=\"fascia2\" points=\"201.4,133.3 10.4,211.9 10.4,219.6 201.4,141.5\"/>\n<polygon class=\"fascia\" points=\"201.4,124.9 10.4,203.5 10.4,212.6 201.4,133.9\"/>\n<polygon class=\"tiles\" points=\"318.4,320.7 588.2,209.1 454,86.1 184.3,197.8\"/>\n<polygon class=\"flash\" points=\"204.5,197.9 444.3,98.7 437.9,88.3 198.1,187.5\"/>\n<polygon class=\"fascia2\" points=\"318.4,329.2 177.8,200.3 177.8,207 318.4,337.2\"/>\n<polygon class=\"fascia\" points=\"318.4,320.7 177.8,191.9 177.8,200.9 318.4,329.8\"/>\n<polygon class=\"fascia\" points=\"318.4,326.8 588.2,215.2 588.2,209.1 318.4,320.7\"/>\n<g class=\"chim\">\n<polygon class=\"side-w\" points=\"345.7,170.9 332.8,166.1 332.8,111.3 345.7,116.1\"/>\n<polygon class=\"side-s\" points=\"345.7,170.9 364.2,163.3 364.2,108.5 345.7,116.1\"/>\n<polygon class=\"side-t\" points=\"345.7,116.1 364.2,108.5 351.3,103.6 332.8,111.3\"/>\n</g>\n<polygon class=\"blind\" points=\"343.3,257.6 364,249 338.2,225.4 317.5,234\"/>\n<polygon class=\"blind\" points=\"481.6,200.4 502.3,191.8 476.6,168.2 455.8,176.8\"/>\n<polyline class=\"leg\" points=\"475.1,154.5 475.1,124.3\"/>\n<polygon class=\"collector\" points=\"507.3,180.4 532.2,170.1 500,114 475.1,124.3\"/>\n<polygon class=\"collector\" points=\"443.9,206.7 468.8,196.4 436.6,140.3 411.7,150.6\"/>\n<polygon class=\"collector\" points=\"418.5,217.2 443.4,206.9 411.2,150.8 386.3,161.1\"/>\n<polygon class=\"collector\" points=\"393.1,227.7 418,217.3 385.8,161.2 360.9,171.5\"/>\n<polyline class=\"leg\" points=\"335.6,212.3 335.6,182\"/>\n<polygon class=\"collector\" points=\"367.8,238.1 392.7,227.8 360.5,171.7 335.6,182\"/>\n<polyline class=\"leg\" points=\"265.3,241.3 265.3,211.1\"/>\n<polygon class=\"collector\" points=\"297.5,267.2 322.4,256.9 290.2,200.8 265.3,211.1\"/>\n<g id=\"panel-roof1\" class=\"panel\">\n<polygon class=\"module\" points=\"325.5,311 364.7,294.8 335.3,267.9 296.2,284.1\"/>\n<polygon class=\"module\" points=\"366.1,294.2 405.3,278 375.9,251.1 336.7,267.3\"/>\n<polygon class=\"module\" points=\"406.7,277.4 445.9,261.2 416.5,234.3 377.3,250.5\"/>\n</g>\n<g id=\"panel-roof2\" class=\"panel\">\n<polygon class=\"module\" points=\"447.2,260.6 486.4,244.4 457.1,217.5 417.9,233.7\"/>\n<polygon class=\"module\" points=\"487.8,243.8 527,227.6 497.7,200.7 458.5,216.9\"/>\n<polygon class=\"module\" points=\"528.4,227.1 567.6,210.8 538.2,183.9 499,200.1\"/>\n</g>\n<g id=\"panel-west\" class=\"panel\">\n<polygon class=\"module\" points=\"310.1,362.9 273.6,349.2 273.6,308.4 310.1,322.2\"/>\n<polygon class=\"module\" points=\"272.4,348.7 235.9,335 235.9,294.2 272.4,308\"/>\n<polygon class=\"module\" points=\"234.6,334.5 198.1,320.7 198.1,280 234.6,293.7\"/>\n<polygon class=\"module\" points=\"196.8,320.2 160.3,306.5 160.3,265.8 196.8,279.5\"/>\n<polygon class=\"module\" points=\"159,306 122.5,292.3 122.5,251.5 159,265.3\"/>\n<polygon class=\"module\" points=\"310.1,578 273.6,564.2 273.6,523.5 310.1,537.3\"/>\n<polygon class=\"module\" points=\"310.1,535 273.6,521.2 273.6,480.5 310.1,494.2\"/>\n<polygon class=\"module\" points=\"310.1,492 273.6,478.2 273.6,437.5 310.1,451.2\"/>\n<polygon class=\"module\" points=\"310.1,448.9 273.6,435.2 273.6,394.5 310.1,408.2\"/>\n<polygon class=\"module\" points=\"310.1,405.9 273.6,392.2 273.6,351.5 310.1,365.2\"/>\n<polygon class=\"module\" points=\"234.6,549.5 198.1,535.8 198.1,495.1 234.6,508.8\"/>\n<polygon class=\"module\" points=\"234.6,506.5 198.1,492.8 198.1,452.1 234.6,465.8\"/>\n<polygon class=\"module\" points=\"234.6,463.5 198.1,449.8 198.1,409 234.6,422.8\"/>\n<polygon class=\"module\" points=\"234.6,420.5 198.1,406.8 198.1,366 234.6,379.8\"/>\n<polygon class=\"module\" points=\"234.6,377.5 198.1,363.7 198.1,323 234.6,336.8\"/>\n</g>\n<g id=\"panel-south\" class=\"panel\">\n<polygon class=\"module\" points=\"318.1,362.7 357.3,346.4 357.3,305.7 318.1,321.9\"/>\n<polygon class=\"module\" points=\"358.7,345.9 397.9,329.6 397.9,288.9 358.7,305.1\"/>\n<polygon class=\"module\" points=\"399.3,329.1 438.5,312.9 438.5,272.1 399.3,288.3\"/>\n<polygon class=\"module\" points=\"318.1,577.7 357.3,561.5 357.3,520.8 318.1,537\"/>\n<polygon class=\"module\" points=\"318.1,534.7 357.3,518.5 357.3,477.8 318.1,494\"/>\n<polygon class=\"module\" points=\"318.1,491.7 357.3,475.5 357.3,434.7 318.1,451\"/>\n<polygon class=\"module\" points=\"318.1,448.7 357.3,432.5 357.3,391.7 318.1,408\"/>\n<polygon class=\"module\" points=\"318.1,405.7 357.3,389.5 357.3,348.7 318.1,364.9\"/>\n</g>\n<polyline class=\"pipe\" points=\"314,592 314,317.9\"/>\n<polyline class=\"post\" points=\"622.9,464.2 622.9,350\"/>\n<polygon class=\"wood-w\" points=\"447.7,428.2 469.2,436.3 469.2,386.8 447.7,378.7\"/>\n<polygon class=\"wood\" points=\"469.2,436.3 660.5,357.1 660.5,307.6 469.2,386.8\"/>\n<g id=\"panel-balcony\" class=\"panel\">\n<polygon class=\"module\" points=\"487.2,425 526.4,408.8 526.4,368.1 487.2,384.3\"/>\n<polygon class=\"module\" points=\"527.7,408.2 566.9,392 566.9,351.3 527.7,367.5\"/>\n<polygon class=\"module\" points=\"568.3,391.4 607.5,375.2 607.5,334.5 568.3,350.7\"/>\n<polygon class=\"module\" points=\"608.9,374.6 648.1,358.4 648.1,317.7 608.9,333.9\"/>\n</g>\n</g><g id=\"flows\">\n<path id=\"flow-roof1\" class=\"flow\" d=\"M385.6 287.2 L389.9 294.2 L451 268.9 L432.7 276.4 L432.7 571.6\"/>\n<path id=\"flow-roof2\" class=\"flow\" d=\"M507.8 236.7 L512.1 243.6 L454.4 267.5 L436.2 275 L436.2 570.1\"/>\n<path id=\"flow-west\" class=\"flow\" d=\"M216.3 543.8 L216.3 550.7 L314 587.4 L425.8 541.2 L425.8 574.4\"/>\n<path id=\"flow-south\" class=\"flow\" d=\"M359 445.9 L429.3 416.8 L429.3 573\"/>\n<path id=\"flow-balcony\" class=\"flow\" d=\"M486.5 425.3 L439.6 441 L439.6 568.7\"/>\n<path id=\"flow-battery\" class=\"flow\" d=\"M411.3 583.5 L365.2 602.6 L365.2 611.6\"/>\n<path id=\"flow-grid\" class=\"flow\" d=\"M411.3 568.4 L406.2 574.4 L290.9 622.1 L44.1 529.1\"/>\n<path id=\"flow-home\" class=\"flow\" d=\"M439 559.4 L458.1 554.1 L458.1 344.3 L560.9 300.9\"/>\n</g><g id=\"labels\">\n<circle id=\"label-roof1\" class=\"anchor\" cx=\"354.7\" cy=\"205.7\" r=\"1\"/>\n<circle id=\"label-roof2\" class=\"anchor\" cx=\"476.9\" cy=\"155.2\" r=\"1\"/>\n<circle id=\"label-west\" class=\"anchor\" cx=\"138\" cy=\"396.3\" r=\"1\"/>\n<circle id=\"label-south\" class=\"anchor\" cx=\"385.5\" cy=\"512.9\" r=\"1\"/>\n<circle id=\"label-balcony\" class=\"anchor\" cx=\"602.9\" cy=\"447.5\" r=\"1\"/>\n<circle id=\"label-home\" class=\"anchor\" cx=\"560.9\" cy=\"300.9\" r=\"1\"/>\n<circle id=\"label-battery\" class=\"anchor\" cx=\"528.4\" cy=\"555.2\" r=\"1\"/>\n<circle id=\"label-grid\" class=\"anchor\" cx=\"127.8\" cy=\"609.6\" r=\"1\"/>\n</g></svg>\n";
const DEFAULT_SVG_EV = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-98 0 758 752\">\n<style>.ew-1,.ew-2,.ew-3{stop-color:#a08c78}.es-1,.es-2,.es-3{stop-color:#b5a18c}.ew-3,.es-3{stop-opacity:0}\n.akku-box .side-s{fill:#2b333d}.akku-box .side-w{fill:#1e252d}.akku-box .side-t{fill:#46515e}.akku-pol{fill:#1e252d}\n.akku-rand{fill:none;stroke:#1e252d;stroke-width:2;stroke-linejoin:round;transition:stroke .4s}.akku.entladen .akku-rand{stroke:var(--hpf-warn);stroke-width:3}\n.seg-leer{fill:#414c59}\n.cellar-back{fill:#bcc3cb}.cellar-floor{fill:#a4abb4}.cellar-east{fill:#adb4bd}\n:host(.dark) .cellar-back{fill:#59626d}:host(.dark) .cellar-floor{fill:#48505a}:host(.dark) .cellar-east{fill:#505963}\n:host(.dark) .akku-box .side-s{fill:#1a2027}:host(.dark) .akku-box .side-w{fill:#12171c}:host(.dark) .akku-box .side-t{fill:#39434e}:host(.dark) .akku-pol,:host(.dark) .akku-rand{fill:#12171c}:host(.dark) .akku-rand{fill:none;stroke:#0e1216}:host(.dark) .seg-leer{fill:#323b46}\n:host(.dark) .akku.entladen .akku-rand{stroke:var(--hpf-warn)}\n.humus-w{fill:#6b5846}.humus-s{fill:#7d6853}.stone{fill:#d3c7b8;opacity:.75}\n:host(.dark) .ew-1,:host(.dark) .ew-2,:host(.dark) .ew-3{stop-color:#5f5245}:host(.dark) .es-1,:host(.dark) .es-2,:host(.dark) .es-3{stop-color:#6f6052}\n:host(.dark) .humus-w{fill:#40352b}:host(.dark) .humus-s{fill:#4c4034}:host(.dark) .stone{fill:#8f8273}\n.trim{fill:#f7f8f9}.white-w{fill:#dfe1e4}.white-s{fill:#f1f2f4}.grey-w{fill:#b1aeb3}.grey-s{fill:#c3c0c4}.yellow{fill:#e6d968}\n.glass{fill:#4a5561}.blind{fill:#a9b0b7}.tiles{fill:#3f4247}.fascia{fill:#2b3035}.fascia2{fill:#aeb3b5}.flash{fill:#77827f}\n.collector{fill:#a7adb5;stroke:#e3e6e9;stroke-width:1.4}.leg{fill:none;stroke:#23272b;stroke-width:1.6}.deck{fill:#b9aa98}.wood{fill:#5b463b}.wood-w{fill:#45352d}.post{fill:none;stroke:#b9bec0;stroke-width:4.5}\n.chim .side-w{fill:#8b9693}.chim .side-s{fill:#a9b3b0}.chim .side-t{fill:#6d7775}.netz circle{fill:#f4f5f7;stroke:#4d5866;stroke-width:2}.netz path{fill:#2b3542}.pipe{fill:none;stroke:#3b4147;stroke-width:3}\n:host(.dark) .trim{fill:#d5dade}\n:host(.dark) .white-w{fill:#98a1ab}\n:host(.dark) .white-s{fill:#b4bcc5}\n:host(.dark) .grey-w{fill:#7b828c}\n:host(.dark) .grey-s{fill:#8d949e}\n:host(.dark) .yellow{fill:#cdbf58}\n:host(.dark) .glass{fill:#2c3642}\n:host(.dark) .blind{fill:#858d96}\n:host(.dark) .tiles{fill:#4b515a}\n:host(.dark) .fascia{fill:#6a727c}\n:host(.dark) .fascia2{fill:#969ea6}\n:host(.dark) .collector{fill:#8a929c;stroke:#bcc3ca}\n:host(.dark) .netz circle{fill:#1b222b;stroke:#aab3be}:host(.dark) .netz path{fill:#e6eaef}\n:host(.dark) .deck{fill:#94887a}\n:host(.dark) .wood{fill:#76594a}\n:host(.dark) .wood-w{fill:#5e473b}\n:host(.dark) .post{stroke:#a3aab1}\n.drive{fill:#b9bdc2}.car polygon{stroke-linejoin:round}.car-side{fill:#1b1e22;stroke:#1b1e22}.car-front{fill:#2a2e34;stroke:#2a2e34}.car-top{fill:#3a4047;stroke:#3a4047}.car-glass{fill:#6d7c8a}.car-dark{fill:#0f1113}.lamp{fill:#fff3c4}.tyre{fill:#0c0e10}.rim{fill:#a4abb3}.wallbox .side-w{fill:#2a323c}.wallbox .side-s{fill:#3c4652}.wallbox .side-t{fill:#566270}\n:host(.dark) .drive{fill:#5d646d}:host(.dark) .car-glass{fill:#566471}</style>\n<defs><clipPath id=\"hpf-keller\"><polygon points=\"318.6,686.8 549.2,591.4 549.2,505.3 318.6,600.7\"/></clipPath></defs><g id=\"scene\">\n<polygon class=\"grass\" points=\"191.8,642.6 650.6,452.7 367.3,346 -91.5,535.9\"/>\n<polygon class=\"drive\" points=\"48.5,583.1 117.6,554.5 -15.4,504.4 -84.6,533\"/>\n<defs><linearGradient id=\"hpf-ew\" gradientUnits=\"userSpaceOnUse\" x1=\"-91.5\" y1=\"535.9\" x2=\"-128.4\" y2=\"633.8\"><stop offset=\"0\" class=\"ew-1\"/><stop offset=\".45\" class=\"ew-2\"/><stop offset=\"1\" class=\"ew-3\"/></linearGradient></defs>\n<polygon fill=\"url(#hpf-ew)\" points=\"-91.5,535.9 191.8,642.6 191.8,754.3 -91.5,647.6\"/>\n<polygon class=\"humus-w\" points=\"-91.5,535.9 191.8,642.6 191.8,652.2 -91.5,545.5\"/>\n<defs><linearGradient id=\"hpf-es\" gradientUnits=\"userSpaceOnUse\" x1=\"191.8\" y1=\"642.6\" x2=\"231.3\" y2=\"738\"><stop offset=\"0\" class=\"es-1\"/><stop offset=\".45\" class=\"es-2\"/><stop offset=\"1\" class=\"es-3\"/></linearGradient></defs>\n<polygon fill=\"url(#hpf-es)\" points=\"191.8,642.6 650.6,452.7 650.6,564.5 191.8,754.3\"/>\n<polygon class=\"humus-s\" points=\"191.8,642.6 650.6,452.7 650.6,462.4 191.8,652.2\"/>\n<ellipse class=\"stone\" cx=\"-35.7\" cy=\"608.2\" rx=\"5\" ry=\"3\"/>\n<ellipse class=\"stone\" cx=\"-25\" cy=\"621.3\" rx=\"3\" ry=\"2\"/>\n<ellipse class=\"stone\" cx=\"93.1\" cy=\"650.7\" rx=\"4\" ry=\"2.6\"/>\n<ellipse class=\"stone\" cx=\"136\" cy=\"685\" rx=\"5.5\" ry=\"3.4\"/>\n<ellipse class=\"stone\" cx=\"151\" cy=\"680.1\" rx=\"3\" ry=\"2\"/>\n<ellipse class=\"stone\" cx=\"118.8\" cy=\"633.2\" rx=\"3\" ry=\"1.8\"/>\n<ellipse class=\"stone\" cx=\"574.5\" cy=\"508.4\" rx=\"4\" ry=\"2.6\"/>\n<ellipse class=\"stone\" cx=\"593\" cy=\"524.9\" rx=\"5.5\" ry=\"3.4\"/>\n<ellipse class=\"stone\" cx=\"609.1\" cy=\"512.2\" rx=\"3\" ry=\"2\"/>\n<ellipse class=\"stone\" cx=\"629.9\" cy=\"484\" rx=\"3.5\" ry=\"2.2\"/>\n<ellipse class=\"stone\" cx=\"572.2\" cy=\"548.6\" rx=\"3\" ry=\"2\"/>\n<polygon class=\"cellar-frame\" points=\"314,694.7 553.8,595.5 553.8,492.8 314,592\"/>\n<g clip-path=\"url(#hpf-keller)\">\n<polygon class=\"cellar-back\" points=\"318.6,686.8 549.2,591.4 549.2,505.3 318.6,600.7\"/>\n<polygon class=\"cellar-floor\" points=\"318.6,686.8 549.2,591.4 495.5,571.2 264.9,666.6\"/>\n<polygon class=\"cellar-east\" points=\"549.2,591.4 495.5,571.2 495.5,474.5 549.2,494.7\"/>\n</g>\n<g id=\"soc\" class=\"akku\">\n<g class=\"akku-box\">\n<polygon class=\"side-w\" points=\"331.6,677.4 322.6,674 322.6,623.2 331.6,626.6\"/>\n<polygon class=\"side-s\" points=\"331.6,677.4 411.1,644.5 411.1,593.7 331.6,626.6\"/>\n<polygon class=\"side-t\" points=\"331.6,626.6 411.1,593.7 402.1,590.3 322.6,623.2\"/>\n</g>\n<polygon class=\"akku-pol\" points=\"411.1,628.5 414.4,627.1 414.4,609 411.1,610.3\"/>\n<polygon class=\"akku-rand\" points=\"331.6,677.4 411.1,644.5 411.1,593.7 331.6,626.6\"/>\n<polygon class=\"seg-leer\" points=\"335.5,670.6 348,665.5 348,625 335.5,630.1\"/>\n<polygon id=\"soc-1\" class=\"seg\" points=\"335.5,670.6 348,665.5 348,625 335.5,630.1\"/>\n<polygon class=\"seg-leer\" points=\"350.3,664.5 362.8,659.3 362.8,618.9 350.3,624\"/>\n<polygon id=\"soc-2\" class=\"seg\" points=\"350.3,664.5 362.8,659.3 362.8,618.9 350.3,624\"/>\n<polygon class=\"seg-leer\" points=\"365.1,658.4 377.6,653.2 377.6,612.7 365.1,617.9\"/>\n<polygon id=\"soc-3\" class=\"seg\" points=\"365.1,658.4 377.6,653.2 377.6,612.7 365.1,617.9\"/>\n<polygon class=\"seg-leer\" points=\"379.9,652.3 392.4,647.1 392.4,606.6 379.9,611.8\"/>\n<polygon id=\"soc-4\" class=\"seg\" points=\"379.9,652.3 392.4,647.1 392.4,606.6 379.9,611.8\"/>\n<polygon class=\"seg-leer\" points=\"394.7,646.1 407.2,641 407.2,600.5 394.7,605.7\"/>\n<polygon id=\"soc-5\" class=\"seg\" points=\"394.7,646.1 407.2,641 407.2,600.5 394.7,605.7\"/>\n<text id=\"soc-text\" x=\"456.9\" y=\"612.3\"></text></g>\n<g class=\"inverter\">\n<polygon class=\"side-w\" points=\"411.3,590.4 404.9,588 404.9,560.8 411.3,563.3\"/>\n<polygon class=\"side-s\" points=\"411.3,590.4 441.3,578 441.3,550.9 411.3,563.3\"/>\n<polygon class=\"side-t\" points=\"411.3,563.3 441.3,550.9 434.8,548.4 404.9,560.8\"/>\n</g>\n<g class=\"netz\" transform=\"translate(-67.9 568.3)\"><circle r=\"16\"/><path d=\"M2.5 -10L-6 2H-0.5L-2.5 10L6 -2H0.5Z\"/></g>\n<polygon class=\"yellow\" points=\"403.3,463.4 437.9,449.1 437.9,92.8 403.3,107.1\"/>\n<polygon class=\"deck\" points=\"493.4,385.1 613.3,335.5 531.8,304.8 411.9,354.4\"/>\n<polygon class=\"wood\" points=\"446.4,340.1 531.8,304.8 531.8,259.1 446.4,294.4\"/>\n<polygon class=\"wood-w\" points=\"660.5,353.3 531.8,304.8 531.8,259.1 660.5,307.6\"/>\n<polygon class=\"yellow\" points=\"198.1,194.4 437.9,95.1 437.9,33.1 198.1,132.3\"/>\n<polygon class=\"trim\" points=\"226.9,168.7 277.6,147.7 277.6,114.5 226.9,135.5\"/>\n<polygon class=\"glass\" points=\"230.4,162.8 274.2,144.6 274.2,120.5 230.4,138.6\"/>\n<polygon class=\"trim\" points=\"298.4,139.1 323.7,128.6 323.7,95.4 298.4,105.9\"/>\n<polygon class=\"glass\" points=\"301.8,133.2 320.3,125.5 320.3,101.4 301.8,109\"/>\n<polygon class=\"trim\" points=\"353.7,116.2 397.5,98.1 397.5,64.9 353.7,83\"/>\n<polygon class=\"glass\" points=\"357.2,110.3 394.1,95 394.1,70.8 357.2,86.1\"/>\n<polygon class=\"grey-w\" points=\"314,357.9 41.4,255.3 41.4,190.7 198.1,126.2 198.1,192 314,298.3\"/>\n<polygon class=\"white-w\" points=\"314,592 41.4,489.4 41.4,255.3 314,357.9\"/>\n<polygon class=\"trim\" points=\"91.8,255.2 59.6,243.1 59.6,208.6 91.8,220.7\"/>\n<polygon class=\"glass\" points=\"88.6,248.3 62.9,238.6 62.9,214.3 88.6,224\"/>\n<polygon class=\"trim\" points=\"130.5,241.3 104.7,231.6 104.7,189.3 130.5,199\"/>\n<polygon class=\"glass\" points=\"127.3,235.5 107.9,228.3 107.9,195 127.3,202.3\"/>\n<polygon class=\"trim\" points=\"167,255 139.1,244.5 139.1,202.2 167,212.7\"/>\n<polygon class=\"glass\" points=\"163.7,249.3 142.3,241.2 142.3,208 163.7,216\"/>\n<polygon class=\"trim\" points=\"94,320.7 66.1,310.2 66.1,268.4 94,278.9\"/>\n<polygon class=\"glass\" points=\"90.8,313.8 69.3,305.7 69.3,275.3 90.8,283.4\"/>\n<polygon class=\"trim\" points=\"132.6,350.5 109,341.6 109,288.3 132.6,297.2\"/>\n<polygon class=\"glass\" points=\"129.4,343.6 112.2,337.1 112.2,295.2 129.4,301.7\"/>\n<polygon class=\"trim\" points=\"171.3,365.1 143.4,354.6 143.4,301.3 171.3,311.8\"/>\n<polygon class=\"glass\" points=\"168,358.1 146.6,350.1 146.6,308.2 168,316.3\"/>\n<polygon class=\"trim\" points=\"132.6,468.5 109,459.6 109,402.5 132.6,411.4\"/>\n<polygon class=\"glass\" points=\"129.4,461.6 112.2,455.1 112.2,409.4 129.4,415.9\"/>\n<polygon class=\"trim\" points=\"171.3,483.1 143.4,472.6 143.4,415.5 171.3,426\"/>\n<polygon class=\"glass\" points=\"168,476.1 146.6,468.1 146.6,422.4 168,430.5\"/>\n<polygon class=\"trim\" points=\"270,524 237.8,511.9 237.8,451 270,463.1\"/>\n<polygon class=\"glass\" points=\"266.8,517.1 241,507.4 241,457.9 266.8,467.6\"/>\n<polygon class=\"trim\" points=\"242.1,290.9 214.2,280.4 214.2,244.1 242.1,254.6\"/>\n<polygon class=\"glass\" points=\"238.9,285.1 217.4,277 217.4,249.8 238.9,257.9\"/>\n<polygon class=\"trim\" points=\"270,409.8 237.8,397.7 237.8,340.6 270,352.8\"/>\n<polygon class=\"glass\" points=\"266.8,402.9 241,393.2 241,347.6 266.8,357.3\"/>\n<polygon class=\"white-s\" points=\"394.3,538.4 493.4,497.4 493.4,263.3 394.3,304.3\"/>\n<polygon class=\"grey-s\" points=\"394.3,304.3 493.4,263.3 493.4,199.2 394.3,240.2\"/>\n<polygon class=\"trim\" points=\"430,361.9 476.1,342.8 476.1,289.5 430,308.6\"/>\n<polygon class=\"glass\" points=\"433.5,354.7 472.7,338.5 472.7,296.6 433.5,312.8\"/>\n<polygon class=\"trim\" points=\"430,491.3 476.1,472.2 476.1,411.3 430,430.4\"/>\n<polygon class=\"glass\" points=\"433.5,484.1 472.7,467.9 472.7,418.4 433.5,434.7\"/>\n<polygon class=\"deck\" points=\"469.2,432.5 660.5,353.3 613.3,335.5 422,414.7\"/>\n<polygon class=\"white-s\" points=\"314,592 447.7,536.7 447.7,302.6 314,357.9\"/>\n<polygon class=\"grey-s\" points=\"314,357.9 447.7,302.6 447.7,243 314,298.3\"/>\n<polygon class=\"trim\" points=\"362.4,417.8 409.7,398.2 409.7,337.3 362.4,356.9\"/>\n<polygon class=\"glass\" points=\"365.9,410.7 406.2,394 406.2,344.5 365.9,361.2\"/>\n<polygon class=\"trim\" points=\"362.4,532 409.7,512.4 409.7,451.5 362.4,471.1\"/>\n<polygon class=\"glass\" points=\"365.9,524.9 406.2,508.2 406.2,458.7 365.9,475.4\"/>\n<polygon class=\"fascia\" points=\"201.4,133.3 471.2,21.7 471.2,13.2 201.4,124.9\"/>\n<polygon class=\"fascia2\" points=\"201.4,133.3 10.4,211.9 10.4,219.6 201.4,141.5\"/>\n<polygon class=\"fascia\" points=\"201.4,124.9 10.4,203.5 10.4,212.6 201.4,133.9\"/>\n<polygon class=\"tiles\" points=\"318.4,320.7 588.2,209.1 454,86.1 184.3,197.8\"/>\n<polygon class=\"flash\" points=\"204.5,197.9 444.3,98.7 437.9,88.3 198.1,187.5\"/>\n<polygon class=\"fascia2\" points=\"318.4,329.2 177.8,200.3 177.8,207 318.4,337.2\"/>\n<polygon class=\"fascia\" points=\"318.4,320.7 177.8,191.9 177.8,200.9 318.4,329.8\"/>\n<polygon class=\"fascia\" points=\"318.4,326.8 588.2,215.2 588.2,209.1 318.4,320.7\"/>\n<g class=\"chim\">\n<polygon class=\"side-w\" points=\"345.7,170.9 332.8,166.1 332.8,111.3 345.7,116.1\"/>\n<polygon class=\"side-s\" points=\"345.7,170.9 364.2,163.3 364.2,108.5 345.7,116.1\"/>\n<polygon class=\"side-t\" points=\"345.7,116.1 364.2,108.5 351.3,103.6 332.8,111.3\"/>\n</g>\n<polygon class=\"blind\" points=\"343.3,257.6 364,249 338.2,225.4 317.5,234\"/>\n<polygon class=\"blind\" points=\"481.6,200.4 502.3,191.8 476.6,168.2 455.8,176.8\"/>\n<polyline class=\"leg\" points=\"475.1,154.5 475.1,124.3\"/>\n<polygon class=\"collector\" points=\"507.3,180.4 532.2,170.1 500,114 475.1,124.3\"/>\n<polygon class=\"collector\" points=\"443.9,206.7 468.8,196.4 436.6,140.3 411.7,150.6\"/>\n<polygon class=\"collector\" points=\"418.5,217.2 443.4,206.9 411.2,150.8 386.3,161.1\"/>\n<polygon class=\"collector\" points=\"393.1,227.7 418,217.3 385.8,161.2 360.9,171.5\"/>\n<polyline class=\"leg\" points=\"335.6,212.3 335.6,182\"/>\n<polygon class=\"collector\" points=\"367.8,238.1 392.7,227.8 360.5,171.7 335.6,182\"/>\n<polyline class=\"leg\" points=\"265.3,241.3 265.3,211.1\"/>\n<polygon class=\"collector\" points=\"297.5,267.2 322.4,256.9 290.2,200.8 265.3,211.1\"/>\n<g id=\"panel-roof1\" class=\"panel\">\n<polygon class=\"module\" points=\"325.5,311 364.7,294.8 335.3,267.9 296.2,284.1\"/>\n<polygon class=\"module\" points=\"366.1,294.2 405.3,278 375.9,251.1 336.7,267.3\"/>\n<polygon class=\"module\" points=\"406.7,277.4 445.9,261.2 416.5,234.3 377.3,250.5\"/>\n</g>\n<g id=\"panel-roof2\" class=\"panel\">\n<polygon class=\"module\" points=\"447.2,260.6 486.4,244.4 457.1,217.5 417.9,233.7\"/>\n<polygon class=\"module\" points=\"487.8,243.8 527,227.6 497.7,200.7 458.5,216.9\"/>\n<polygon class=\"module\" points=\"528.4,227.1 567.6,210.8 538.2,183.9 499,200.1\"/>\n</g>\n<g id=\"panel-west\" class=\"panel\">\n<polygon class=\"module\" points=\"310.1,362.9 273.6,349.2 273.6,308.4 310.1,322.2\"/>\n<polygon class=\"module\" points=\"272.4,348.7 235.9,335 235.9,294.2 272.4,308\"/>\n<polygon class=\"module\" points=\"234.6,334.5 198.1,320.7 198.1,280 234.6,293.7\"/>\n<polygon class=\"module\" points=\"196.8,320.2 160.3,306.5 160.3,265.8 196.8,279.5\"/>\n<polygon class=\"module\" points=\"159,306 122.5,292.3 122.5,251.5 159,265.3\"/>\n<polygon class=\"module\" points=\"310.1,578 273.6,564.2 273.6,523.5 310.1,537.3\"/>\n<polygon class=\"module\" points=\"310.1,535 273.6,521.2 273.6,480.5 310.1,494.2\"/>\n<polygon class=\"module\" points=\"310.1,492 273.6,478.2 273.6,437.5 310.1,451.2\"/>\n<polygon class=\"module\" points=\"310.1,448.9 273.6,435.2 273.6,394.5 310.1,408.2\"/>\n<polygon class=\"module\" points=\"310.1,405.9 273.6,392.2 273.6,351.5 310.1,365.2\"/>\n<polygon class=\"module\" points=\"234.6,549.5 198.1,535.8 198.1,495.1 234.6,508.8\"/>\n<polygon class=\"module\" points=\"234.6,506.5 198.1,492.8 198.1,452.1 234.6,465.8\"/>\n<polygon class=\"module\" points=\"234.6,463.5 198.1,449.8 198.1,409 234.6,422.8\"/>\n<polygon class=\"module\" points=\"234.6,420.5 198.1,406.8 198.1,366 234.6,379.8\"/>\n<polygon class=\"module\" points=\"234.6,377.5 198.1,363.7 198.1,323 234.6,336.8\"/>\n</g>\n<g id=\"panel-south\" class=\"panel\">\n<polygon class=\"module\" points=\"318.1,362.7 357.3,346.4 357.3,305.7 318.1,321.9\"/>\n<polygon class=\"module\" points=\"358.7,345.9 397.9,329.6 397.9,288.9 358.7,305.1\"/>\n<polygon class=\"module\" points=\"399.3,329.1 438.5,312.9 438.5,272.1 399.3,288.3\"/>\n<polygon class=\"module\" points=\"318.1,577.7 357.3,561.5 357.3,520.8 318.1,537\"/>\n<polygon class=\"module\" points=\"318.1,534.7 357.3,518.5 357.3,477.8 318.1,494\"/>\n<polygon class=\"module\" points=\"318.1,491.7 357.3,475.5 357.3,434.7 318.1,451\"/>\n<polygon class=\"module\" points=\"318.1,448.7 357.3,432.5 357.3,391.7 318.1,408\"/>\n<polygon class=\"module\" points=\"318.1,405.7 357.3,389.5 357.3,348.7 318.1,364.9\"/>\n</g>\n<polyline class=\"pipe\" points=\"314,592 314,317.9\"/>\n<polyline class=\"post\" points=\"622.9,464.2 622.9,350\"/>\n<polygon class=\"wood-w\" points=\"447.7,428.2 469.2,436.3 469.2,386.8 447.7,378.7\"/>\n<polygon class=\"wood\" points=\"469.2,436.3 660.5,357.1 660.5,307.6 469.2,386.8\"/>\n<g id=\"panel-balcony\" class=\"panel\">\n<polygon class=\"module\" points=\"487.2,425 526.4,408.8 526.4,368.1 487.2,384.3\"/>\n<polygon class=\"module\" points=\"527.7,408.2 566.9,392 566.9,351.3 527.7,367.5\"/>\n<polygon class=\"module\" points=\"568.3,391.4 607.5,375.2 607.5,334.5 568.3,350.7\"/>\n<polygon class=\"module\" points=\"608.9,374.6 648.1,358.4 648.1,317.7 608.9,333.9\"/>\n</g>\n<g class=\"wallbox\">\n<polygon class=\"side-w\" points=\"183.4,503 172.6,499 172.6,468.5 183.4,472.6\"/>\n<polygon class=\"side-s\" points=\"183.4,503 188.4,500.9 188.4,470.5 183.4,472.6\"/>\n<polygon class=\"side-t\" points=\"183.4,472.6 188.4,470.5 177.7,466.5 172.6,468.5\"/>\n</g>\n<g id=\"ev-car\" class=\"car\">\n<polygon class=\"car-top\" points=\"1,493.2 -41.9,478.2 0.8,460.5 43.7,475.6\"/>\n<polygon class=\"car-top\" points=\"10.7,499.5 1,493.2 43.7,475.6 53.4,481.9\"/>\n<polygon class=\"car-glass\" points=\"30,528.1 10.7,499.5 53.4,481.9 72.7,510.4\"/>\n<polygon class=\"car-top\" points=\"49.8,545.4 30,528.1 72.7,510.4 92.4,527.8\"/>\n<polygon class=\"car-front\" points=\"50.4,562.4 49.8,545.4 92.4,527.8 93.1,544.8\"/>\n<polygon class=\"lamp\" points=\"52.3,551 60.1,547.7 60.1,543.2 52.3,546.4\"/>\n<polygon class=\"lamp\" points=\"83.4,538.1 91.2,534.9 91.2,530.3 83.4,533.5\"/>\n<polygon class=\"car-dark\" points=\"58.5,556.8 85,545.8 85,540.5 58.5,551.5\"/>\n<polygon class=\"car-side\" points=\"50.4,562.4 49.8,545.4 30,528.1 10.7,499.5 1,493.2 -41.9,478.2 -50.9,496.9 -52.6,523.6\"/>\n<polygon class=\"car-glass\" points=\"22.5,523.4 8.6,502.1 -2.2,496.2 -2.2,513.7\"/>\n<polygon class=\"car-glass\" points=\"-4.3,512.9 -4.3,495.4 -23.6,488.5 -23.6,505.6\"/>\n<polygon class=\"car-glass\" points=\"-25.8,504.8 -25.8,487.7 -39.7,483.2 -46.6,497\"/>\n<polygon class=\"tyre\" points=\"22.5,550.4 22.8,547.4 23.7,544.8 25,542.8 26.8,541.5 28.9,541.1 31.1,541.5 33.3,542.8 35.4,544.8 37.2,547.4 38.5,550.4 39.4,553.6 39.7,556.9 39.4,559.9 38.5,562.5 37.2,564.4 35.4,565.7 33.3,566.1 31.1,565.7 28.9,564.5 26.8,562.5 25,559.9 23.7,556.9 22.8,553.6\"/>\n<polygon class=\"rim\" points=\"26.2,551.8 26.3,550 26.8,548.5 27.6,547.4 28.6,546.7 29.8,546.4 31.1,546.7 32.4,547.4 33.6,548.5 34.6,550 35.4,551.8 35.9,553.6 36,555.5 35.9,557.2 35.4,558.7 34.6,559.8 33.6,560.6 32.4,560.8 31.1,560.6 29.8,559.8 28.6,558.7 27.6,557.2 26.8,555.5 26.3,553.6\"/>\n<polygon class=\"tyre\" points=\"-40.8,526.5 -40.5,523.5 -39.7,520.9 -38.3,518.9 -36.5,517.7 -34.4,517.3 -32.2,517.7 -30,518.9 -27.9,520.9 -26.2,523.5 -24.8,526.5 -23.9,529.8 -23.6,533 -23.9,536 -24.8,538.6 -26.2,540.6 -27.9,541.9 -30,542.3 -32.2,541.9 -34.4,540.6 -36.5,538.6 -38.3,536 -39.7,533 -40.5,529.8\"/>\n<polygon class=\"rim\" points=\"-37.2,527.9 -37,526.2 -36.5,524.7 -35.7,523.5 -34.7,522.8 -33.5,522.6 -32.2,522.8 -30.9,523.5 -29.8,524.7 -28.7,526.2 -27.9,527.9 -27.5,529.8 -27.3,531.6 -27.5,533.4 -27.9,534.9 -28.7,536 -29.8,536.7 -30.9,537 -32.2,536.7 -33.5,536 -34.7,534.9 -35.7,533.4 -36.5,531.6 -37,529.8\"/>\n<polygon class=\"seg-leer\" points=\"-12.3,532.7 -18.5,530.4 -18.5,514.4 -12.3,516.7\"/>\n<polygon id=\"ev-soc-1\" class=\"seg\" points=\"-12.3,532.7 -18.5,530.4 -18.5,514.4 -12.3,516.7\"/>\n<polygon class=\"seg-leer\" points=\"-4.5,535.6 -10.8,533.3 -10.8,517.3 -4.5,519.6\"/>\n<polygon id=\"ev-soc-2\" class=\"seg\" points=\"-4.5,535.6 -10.8,533.3 -10.8,517.3 -4.5,519.6\"/>\n<polygon class=\"seg-leer\" points=\"3.2,538.5 -3,536.2 -3,520.2 3.2,522.6\"/>\n<polygon id=\"ev-soc-3\" class=\"seg\" points=\"3.2,538.5 -3,536.2 -3,520.2 3.2,522.6\"/>\n<polygon class=\"seg-leer\" points=\"10.9,541.5 4.7,539.1 4.7,523.1 10.9,525.5\"/>\n<polygon id=\"ev-soc-4\" class=\"seg\" points=\"10.9,541.5 4.7,539.1 4.7,523.1 10.9,525.5\"/>\n<polygon class=\"seg-leer\" points=\"18.6,544.4 12.4,542 12.4,526 18.6,528.4\"/>\n<polygon id=\"ev-soc-5\" class=\"seg\" points=\"18.6,544.4 12.4,542 12.4,526 18.6,528.4\"/>\n</g>\n</g><g id=\"flows\">\n<path id=\"flow-roof1\" class=\"flow\" d=\"M385.6 287.2 L389.9 294.2 L451 268.9 L432.7 276.4 L432.7 571.6\"/>\n<path id=\"flow-roof2\" class=\"flow\" d=\"M507.8 236.7 L512.1 243.6 L454.4 267.5 L436.2 275 L436.2 570.1\"/>\n<path id=\"flow-west\" class=\"flow\" d=\"M216.3 543.8 L216.3 550.7 L314 587.4 L425.8 541.2 L425.8 574.4\"/>\n<path id=\"flow-south\" class=\"flow\" d=\"M359 445.9 L429.3 416.8 L429.3 573\"/>\n<path id=\"flow-balcony\" class=\"flow\" d=\"M486.5 425.3 L439.6 441 L439.6 568.7\"/>\n<path id=\"flow-battery\" class=\"flow\" d=\"M411.3 583.5 L365.2 602.6 L365.2 611.6\"/>\n<path id=\"flow-grid\" class=\"flow\" d=\"M411.3 568.4 L406.2 574.4 L191.8 663.1 L-55 570.2\"/>\n<path id=\"flow-home\" class=\"flow\" d=\"M439 559.4 L458.1 554.1 L458.1 344.3 L560.9 300.9\"/>\n<path id=\"flow-ev\" class=\"flow\" d=\"M411.3 572.3 L403.9 563.9 L307.1 603.9 L176.1 554.6 L178.5 487.5 L131.3 527.7 L84.2 521.3\"/>\n</g><g id=\"labels\">\n<circle id=\"label-roof1\" class=\"anchor\" cx=\"354.7\" cy=\"205.7\" r=\"1\"/>\n<circle id=\"label-roof2\" class=\"anchor\" cx=\"476.9\" cy=\"155.2\" r=\"1\"/>\n<circle id=\"label-west\" class=\"anchor\" cx=\"138\" cy=\"396.3\" r=\"1\"/>\n<circle id=\"label-south\" class=\"anchor\" cx=\"385.5\" cy=\"512.9\" r=\"1\"/>\n<circle id=\"label-balcony\" class=\"anchor\" cx=\"602.9\" cy=\"447.5\" r=\"1\"/>\n<circle id=\"label-home\" class=\"anchor\" cx=\"560.9\" cy=\"300.9\" r=\"1\"/>\n<circle id=\"label-battery\" class=\"anchor\" cx=\"528.4\" cy=\"555.2\" r=\"1\"/>\n<circle id=\"label-grid\" class=\"anchor\" cx=\"-14.3\" cy=\"634.5\" r=\"1\"/>\n<circle id=\"label-ev\" class=\"anchor\" cx=\"205.2\" cy=\"651.4\" r=\"1\"/>\n</g></svg>\n"; // mit Auto, Einfahrt und Wallbox
const NS = "http://www.w3.org/2000/svg";

const CSS = `
:host{--hpf-pv:#f2b632;--hpf-good:#35b37a;--hpf-warn:#ee8434;--hpf-low:#e0453c;--hpf-home:#4a9fe0;
 --hpf-panel-off:#1b2c4d;--hpf-panel-on:#58b4f5;
 --wall-w:#c9cdd3;--wall-s:#e6e8eb;--roof:#717a86;--roof-edge:#565e69;--window:#8fa9bf;
 --grass:#a9c19a;--earth-w:#7b6a5a;--earth-s:#8f7d6b;--cellar:#cfd3d8;--cellar-floor:#b4b9c0;--cellar-east:#bcc1c8;--frame:#9ba1a9;--pole:#6b7280;--rail:#aeb4bc;
 --pill:rgba(255,255,255,.93);--pill-text:#1c2430;--pill-sub:#4d5866}
:host(.dark){--hpf-panel-off:#2a4478;--wall-w:#98a1ab;--wall-s:#b4bcc5;--roof:#565d67;--roof-edge:#6a727c;--window:#2c3642;
 --grass:#587a5c;--earth-w:#57493d;--earth-s:#6a5a4c;--cellar:#79828d;--cellar-floor:#606974;--cellar-east:#6a737e;--frame:#929ba6;--pole:#a9b1bb;--rail:#8f98a3;
 --pill:rgba(20,25,32,.9);--pill-text:#f2f4f7;--pill-sub:#b4bdc9}
ha-card{display:block;overflow:hidden;padding:14px 10px 8px;box-sizing:border-box}
header{display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;padding:0 2px 6px;gap:8px}
.pv{display:flex;flex-direction:column;gap:5px}
.pv .cap{text-align:left;padding-left:4px}
.badge.total{min-height:65px;font-size:1.45rem;gap:7px;cursor:default}
.badge.total svg{width:23px;height:23px}
.badge.total .bv{flex:1;text-align:right}
.sub{flex-basis:100%;font-size:.85rem;color:var(--secondary-text-color,#5b6572)}
.sub:empty{display:none}
.day:not([hidden]){display:flex;flex-direction:column;gap:5px;margin-left:auto}
.cap{font-size:.85rem;color:var(--secondary-text-color,#5b6572);text-align:right;padding-right:4px}
.badge{display:flex;align-items:center;gap:5px;min-height:30px;padding:3px 8px 3px 6px;box-sizing:border-box;border:1.5px solid var(--c);border-radius:9px;
 background:var(--pill);color:var(--pill-text);font:inherit;font-size:.78rem;line-height:1.1;cursor:pointer;text-align:left}
.badge:focus-visible{outline:2px solid var(--c);outline-offset:2px}
.badge svg{width:15px;height:15px;flex:none;fill:var(--c)}
.badge .bn{flex:1;color:var(--pill-sub);white-space:nowrap}
.badge .bv{font-weight:600;white-space:nowrap;font-variant-numeric:tabular-nums}
.err{padding:8px 6px;color:var(--error-color,#c62828);font-size:.85rem}
svg{display:block;width:100%;height:auto}
.grass{fill:var(--grass)}.earth-w{fill:var(--earth-w)}.earth-s{fill:var(--earth-s)}
.cellar-frame{fill:var(--frame)}.cellar-back{fill:var(--cellar)}.cellar-floor{fill:var(--cellar-floor)}.cellar-east{fill:var(--cellar-east)}
.wall-w{fill:var(--wall-w)}.wall-s{fill:var(--wall-s)}.roof{fill:var(--roof)}.roof-edge{fill:var(--roof-edge)}.window{fill:var(--window)}
.slab{fill:var(--frame)}.rail{fill:var(--rail)}
.battery .side-s{fill:#3c4652}.battery .side-w{fill:#2a323c}.battery .side-t{fill:#566270}
.inverter .side-s{fill:#f4f5f7}.inverter .side-w{fill:#c5cad1}.inverter .side-t{fill:#fff}
:host(.dark) .battery .side-s{fill:#46515e}:host(.dark) .battery .side-w{fill:#343d48}:host(.dark) .battery .side-t{fill:#6b7887}
.pole path{fill:none;stroke:var(--pole);stroke-width:4;stroke-linecap:round}
.panel{--lvl:0}
.module{fill:color-mix(in oklab,var(--hpf-panel-on) calc(var(--lvl)*100%),var(--hpf-panel-off));stroke:rgba(255,255,255,.28);stroke-width:.8;transition:fill 1s}
.anchor{fill:none}
.flow{fill:none;stroke:none}
.line,.halo,.core{fill:none;stroke:var(--c);stroke-linejoin:round;stroke-linecap:round;transition:opacity .8s,stroke .4s}
.line{stroke-width:2;opacity:.12}.halo{stroke-width:9;opacity:0}.core{stroke-width:3;opacity:0}
.on .line{opacity:.5}.on .halo{opacity:calc(.12 + .2*var(--i))}.on .core{opacity:calc(.6 + .4*var(--i))}
.still .halo,.still .core{opacity:0}.still.on .line{opacity:.9}
.akku{cursor:pointer;outline:none}
.seg{fill:var(--soc-c,var(--hpf-good));fill-opacity:0;transition:fill-opacity .8s,fill .4s}
.seg.puls{animation:hpf-puls 2.4s ease-in-out infinite}
@keyframes hpf-puls{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){.seg.puls{animation:none}}
#soc-text{text-anchor:middle;font:700 29px var(--paper-font-body1_-_font-family,Roboto,system-ui,sans-serif);fill:var(--pill-text);font-variant-numeric:tabular-nums}
.akku:focus-visible .akku-rand{stroke:var(--hpf-home);stroke-width:4}
.pill{cursor:pointer;outline:none}
.pill rect{fill:var(--pill);stroke:var(--c,transparent);stroke-width:1.6}
.pill:focus-visible rect{stroke-width:4}
.pill text{text-anchor:middle;font-family:var(--paper-font-body1_-_font-family,Roboto,system-ui,sans-serif)}
.pill .n{font-size:17px;fill:var(--pill-sub)}
.pill.warten{opacity:.5}
.ev-badge{cursor:default}.ev-badge [role=button]{cursor:pointer;outline:none}
.ev-badge .taste{fill:color-mix(in srgb,var(--hpf-home) 20%,transparent);stroke:none}
.ev-badge .flaeche{fill:transparent;stroke:none}
.ev-badge [role=button]:focus-visible .flaeche{stroke:var(--hpf-home);stroke-width:3}
.ev-badge .m{font-size:18px;font-weight:600;fill:var(--pill-text)}
dialog{border:0;border-radius:16px;padding:14px;min-width:230px;max-width:85vw;background:var(--card-background-color,#fff);color:var(--primary-text-color,#1c2430);box-shadow:0 8px 32px rgba(0,0,0,.35)}
dialog::backdrop{background:rgba(0,0,0,.4)}
dialog h3{margin:2px 6px 10px;font-size:1rem;font-weight:600}
dialog button{display:flex;align-items:center;gap:10px;width:100%;min-height:46px;margin-top:6px;padding:8px 14px;border:1.5px solid var(--divider-color,#d5dae0);border-radius:11px;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}
dialog button[aria-checked=true]{border-color:var(--hpf-good);font-weight:600}
dialog button[aria-checked=true]::after{content:"✓";margin-left:auto;color:var(--hpf-good)}
dialog button:focus-visible{outline:2px solid var(--hpf-home);outline-offset:2px}
.pill .v{font-size:21px;font-weight:600;fill:var(--pill-text);font-variant-numeric:tabular-nums}
`;

const BAD = new Set(["unavailable", "unknown", "none", ""]);

/** Leistung in Watt oder null. Rechnet kW/MW anhand der Einheit um. */
export function readPower(hass, id) {
  const st = id && hass?.states?.[id];
  if (!st || st.state == null || BAD.has(String(st.state).toLowerCase())) return null;
  const n = Number(st.state);
  if (!Number.isFinite(n)) return null;
  const u = st.attributes?.unit_of_measurement;
  return u === "kW" ? n * 1000 : u === "MW" ? n * 1e6 : n;
}
/** Energie in kWh oder null */
export function readEnergy(hass, id) {
  const v = readPower(hass, id), u = hass?.states?.[id]?.attributes?.unit_of_measurement;
  return v === null ? null : u === "Wh" ? v / 1000 : u === "MWh" ? v * 1000 : v;
}
const list = (v) => (v == null ? [] : Array.isArray(v) ? v : [v]);

/** Summe; complete=false, sobald ein Wert fehlt. value=null, wenn alle fehlen. */
export function sum(values) {
  const ok = values.filter((v) => v !== null);
  return { value: ok.length ? ok.reduce((a, b) => a + b, 0) : null, complete: ok.length === values.length };
}
/** Vorzeichenbehaftete Leistung: positiv = Laden bzw. Einspeisung. */
export function signed(hass, cfg, plus, minus) {
  if (!cfg) return null;
  if (cfg[plus] || cfg[minus]) {
    const a = cfg[plus] ? readPower(hass, cfg[plus]) : 0;
    const b = cfg[minus] ? readPower(hass, cfg[minus]) : 0;
    return a === null || b === null ? null : Math.abs(a) - Math.abs(b);
  }
  const v = readPower(hass, cfg.power);
  return v === null ? null : cfg.positive === minus ? -v : v;
}

/** Feste Plätze am Haus: Schlüssel in der Konfiguration -> Standardname */
export const SLOTS = { roof1: "Dach 1", roof2: "Dach 2", south: "Südseite", west: "Westseite", balcony: "Balkon" };
/** Tages-Badges rechts oben: Schlüssel -> Text, Farbe, Symbol (24 x 24) */
const DAY = {
  home_energy: ["Verbrauch", "var(--hpf-home)", "M12 3 2.5 11.5H5V20h5v-6h4v6h5v-8.5h2.5z"],
  import_energy: ["Netzbezug", "var(--hpf-warn)", "M10.5 3h3v9H18l-6 6-6-6h4.5zM4 19.5h16V22H4z"],
  export_energy: ["Einspeisung", "var(--hpf-good)", "M10.5 18h3V9H18l-6-6-6 6h4.5zM4 19.5h16V22H4z"],
};
const ICON_SUN = "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM11 1h2v4h-2zM11 19h2v4h-2zM1 11h4v2H1zM19 11h4v2h-4zM3.5 4.9l1.4-1.4 2.8 2.8-1.4 1.4zM16.3 17.7l1.4-1.4 2.8 2.8-1.4 1.4zM3.5 19.1l2.8-2.8 1.4 1.4-2.8 2.8zM16.3 6.3l2.8-2.8 1.4 1.4-2.8 2.8z";
const ICON_YIELD = "M4 13h4v8H4zM10 8h4v13h-4zM16 3h4v18h-4z";
const svgIcon = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
/** Bedeutung eines positiven Werts, falls nicht angegeben */
const POSITIVE = { battery: "discharge", grid: "import" };
/** Auto angesteckt? Nein, wenn der Ladestand-Sensor eingetragen ist, aber keinen Wert liefert und auch nichts lädt. */
export const carPresent = (ev, soc, charging) => !ev.soc || soc !== null || charging;
/** Was ein Antippen des Modus auslöst: Auswahl, Umschalten oder nur Details (bei reinen Anzeige-Sensoren) */
export function modeAction(hass, id) {
  const st = hass?.states?.[id], domain = String(id ?? "").split(".")[0];
  if (!st || String(st.state).toLowerCase() === "unavailable") return { type: "info" };
  if (domain === "select" || domain === "input_select") {
    const options = list(st.attributes?.options);
    return options.length ? { type: "select", domain, options, current: st.state } : { type: "info" };
  }
  return domain === "switch" || domain === "input_boolean" ? { type: "toggle", domain } : { type: "info" };
}
const has = (o, keys) => !!o && keys.some((k) => list(o[k]).length > 0 && o[k] !== "");

/** Sensoren aus Text, Liste oder { entity, entity_2, … } */
export const entities = (v) => (v && typeof v === "object" && !Array.isArray(v)
  ? ["entity", "entity_2", "entity_3", "entity_4"].flatMap((k) => list(v[k])) : list(v)).filter(Boolean);

/** Bringt die Konfiguration in eine einheitliche Form. Noch leere Abschnitte werden ausgelassen. */
export function normalize(c) {
  if (!c || typeof c !== "object") throw new Error("Konfiguration fehlt");
  const out = { ...c, title: c.title || "PV gesamt", threshold: c.threshold ?? 20 };
  if (c.pv !== undefined) {
    if (!Array.isArray(c.pv)) throw new Error("„pv“ muss eine Liste sein");
    c.pv.forEach((s, i) => { if (!s?.slot || !s?.entity) throw new Error(`pv[${i}]: „slot“ und „entity“ sind Pflicht`); });
    out.pv = c.pv;
  } else {
    out.pv = Object.keys(SLOTS).filter((k) => c[k]?.entity).map((k) => ({ ...c[k], slot: k, name: c[k].name || SLOTS[k] }));
  }
  for (const [k, plus, minus] of [["battery", "charge", "discharge"], ["grid", "export", "import"]]) {
    out[k] = has(c[k], ["power", plus, minus, "soc"]) ? { ...c[k], positive: c[k].positive || POSITIVE[k] } : null;
    if (out[k] && ![plus, minus].includes(out[k].positive)) throw new Error(`${k}: „positive“ muss „${plus}“ oder „${minus}“ sein`);
  }
  out.ev = has(c.ev, ["soc", "mode", "mode_control", "power"]) ? { ...c.ev, name: c.ev.name || "E-Auto" } : null;
  const home = entities(c.home);
  out.home = home.length ? { name: c.home.name || "Haus", entity: home } : null;
  out.day = Object.keys(DAY).filter((k) => typeof c.today?.[k] === "string" && c.today[k]).map((k) => [k, c.today[k]]);
  out.energy_today = entities(c.energy_today);
  return out;
}

const entity = (name) => ({ name, selector: { entity: { filter: { domain: "sensor" } } } });
const anyOf = (name, domain) => ({ name, selector: { entity: { filter: { domain } } } });
const SWITCHES = ["select", "input_select", "switch", "input_boolean"];
const choice = (options) => ({ name: "positive", selector: { select: { mode: "dropdown", options: options.map(([value, label]) => ({ value, label })) } } });
const watt = (name, max) => ({ name, selector: { number: { min: 0, max, step: 1, mode: "box", unit_of_measurement: "W" } } });
const percent = (name) => ({ name, selector: { number: { min: 0, max: 100, step: 1, mode: "box", unit_of_measurement: "%" } } });
const section = (name, title, icon, schema) => ({ type: "expandable", name, title, icon, schema });

/** Formular für den visuellen Editor von Home Assistant */
export function configForm() {
  const labels = {
    title: "Überschrift", entity_2: "Sensor 2 (optional)", entity_3: "Sensor 3 (optional)", entity_4: "Sensor 4 (optional)", house_svg: "Andere Hauszeichnung (Pfad)", threshold: "Ruheschwelle",
    home_energy: "Heute im Haus verbraucht", import_energy: "Heute vom Netz bezogen", export_energy: "Heute ins Netz eingespeist",
    entity: "Sensor", name: "Beschriftung", max: "Leistung bei voller Helligkeit", power: "Leistung", soc: "Ladestand (%)", low: "Orange unter", critical: "Rot unter",
    positive: "Positiver Wert bedeutet", charge: "Getrennter Sensor: Laden", discharge: "Getrennter Sensor: Entladen",
    import: "Getrennter Sensor: Netzbezug", export: "Getrennter Sensor: Einspeisung",
    mode: "Lademodus", mode_control: "Schalter oder Auswahl zum Ändern (optional)",
  };
  const helpers = {
    entity_2: "Mehrere Sensoren werden summiert.",
    house_svg: "Leer lassen für die eingebaute Hauszeichnung.",
    home_energy: "Energiesensoren (kWh), die täglich auf 0 zurückgesetzt werden.",
    mode: "Auswahl und Schalter lassen sich direkt am Haus bedienen.",
    mode_control: "Nur nötig, wenn der Lademodus ein reiner Anzeige-Sensor ist.",
    threshold: "Darunter stehen die Linien still. Standard: 20 W.",
    max: "Standard: 2000 W.",
    low: "Standard: 30 %.",
    critical: "Standard: 15 %.",
    charge: "Nur ausfüllen, wenn es keinen gemeinsamen Leistungssensor gibt.",
    import: "Nur ausfüllen, wenn es keinen gemeinsamen Leistungssensor gibt.",
  };
  return {
    schema: [
      ...Object.entries(SLOTS).map(([k, t]) => section(k, `PV ${t}`, "mdi:solar-panel", [entity("entity"), { name: "name", selector: { text: {} } }, watt("max", 50000)])),
      section("energy_today", "PV-Ertrag heute", "mdi:counter", ["entity", "entity_2", "entity_3", "entity_4"].map(entity)),
      section("today", "Tageswerte rechts oben", "mdi:calendar-today", Object.keys(DAY).map(entity)),
      section("battery", "Speicher", "mdi:home-battery", [entity("power"), choice([["discharge", "Entladen (Laden ist negativ)"], ["charge", "Laden (Entladen ist negativ)"]]), entity("soc"), percent("low"), percent("critical"), entity("charge"), entity("discharge")]),
      section("grid", "Netz", "mdi:transmission-tower", [entity("power"), choice([["import", "Netzbezug (Einspeisung ist negativ)"], ["export", "Einspeisung (Netzbezug ist negativ)"]]), entity("import"), entity("export")]),
      section("home", "Hausverbrauch", "mdi:home-lightning-bolt", [entity("entity"), entity("entity_2"), entity("entity_3"), { name: "name", selector: { text: {} } }]),
      section("ev", "E-Auto und Wallbox", "mdi:car-electric", [entity("soc"), anyOf("mode", [...SWITCHES, "sensor", "binary_sensor"]), anyOf("mode_control", SWITCHES), entity("power"), { name: "name", selector: { text: {} } }, percent("low"), percent("critical")]),
      { name: "house_svg", selector: { text: {} } },
      { name: "title", selector: { text: {} } },
      watt("threshold", 1000),
    ],
    computeLabel: (s) => labels[s.name],
    computeHelper: (s) => helpers[s.name],
    assertConfig: (c) => {
      if (c.pv !== undefined) throw new Error("Die Schreibweise mit „pv:“ lässt sich nur als YAML bearbeiten.");
      if (typeof c.energy_today === "string" || Array.isArray(c.energy_today) || Array.isArray(c.home?.entity))
        throw new Error("Listen bei „energy_today“ und „home.entity“ lassen sich nur als YAML bearbeiten.");
    },
  };
}

/** Füllung (0 bis 1) der n Segmente für einen Ladestand in % */
export const segments = (soc, n = 5) => Array.from({ length: n }, (_, i) => Math.min(1, Math.max(0, (soc / 100) * n - i)));
/** Farbe nach Ladestand; Grenzen in % */
export const socLevel = (soc, low, critical) => (soc < critical ? "low" : soc < low ? "warn" : "good");

const Base = globalThis.HTMLElement ?? class {};
class HomebasePowerFlow extends Base {
  static getStubConfig() {
    return { battery: { positive: POSITIVE.battery }, grid: { positive: POSITIVE.grid } };
  }
  static getConfigForm() { return configForm(); }
  setConfig(config) {
    this._cfg = normalize(config);
    this._built = false;
    this._last = null;
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    this._load();
  }
  set hass(h) {
    this._hass = h;
    this._update();
  }
  getCardSize() { return 8; }
  getGridOptions() { return { columns: 12, min_columns: 6 }; }
  connectedCallback() {
    this._mq ??= matchMedia("(prefers-reduced-motion: reduce)");
    this._mqCb ??= () => { this._last = null; this._update(); };
    this._mq.addEventListener("change", this._mqCb);
    this._last = null;
    this._update();
  }
  disconnectedCallback() { this._mq?.removeEventListener("change", this._mqCb); }

  async _load() {
    const cfg = this._cfg;
    const builtin = cfg.ev ? DEFAULT_SVG_EV : DEFAULT_SVG;
    let text = builtin, error = "";
    if (cfg.house_svg) {
      try {
        const r = await fetch(cfg.house_svg);
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        text = await r.text();
      } catch (e) { error = `Hauszeichnung ${cfg.house_svg} nicht ladbar (${e.message}), eingebaute Zeichnung wird gezeigt.`; }
    }
    if (cfg !== this._cfg) return;
    let svg = this._parse(text);
    if (!svg) { error = "Hauszeichnung ist kein gültiges SVG, eingebaute Zeichnung wird gezeigt."; svg = this._parse(builtin); }
    this._build(svg, error);
  }
  _parse(text) {
    const doc = new DOMParser().parseFromString(text, "image/svg+xml");
    const svg = doc.documentElement;
    if (doc.querySelector("parsererror") || svg.localName !== "svg") return null;
    svg.querySelectorAll("script,foreignObject").forEach((e) => e.remove());
    for (const el of [svg, ...svg.querySelectorAll("*")])
      for (const a of [...el.attributes])
        if (/^on/i.test(a.name) || /^\s*javascript:/i.test(a.value)) el.removeAttribute(a.name);
    return document.importNode(svg, true);
  }
  _build(svg, error) {
    const root = this.shadowRoot;
    root.innerHTML = `<style>${CSS}</style><ha-card><header><div class="pv"><div class="cap title"></div><div class="badge total" style="--c:var(--hpf-pv)">${svgIcon(ICON_SUN)}<span class="bv">–</span></div></div><div class="day" hidden><div class="cap">Heute in kWh</div></div><div class="sub"></div></header><div class="err" hidden></div></ha-card>`;
    root.querySelector(".title").textContent = this._cfg.title;
    const err = root.querySelector(".err"), day = root.querySelector(".day");
    day.hidden = !this._cfg.day.length;
    const badge = (parent, id, text, color, icon) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "badge";
      b.style.setProperty("--c", color);
      b.innerHTML = `${svgIcon(icon)}<span class="bn">${text}</span><span class="bv">–</span>`;
      b.addEventListener("click", () => this._moreInfo(id));
      parent.append(b);
      return b.querySelector(".bv");
    };
    this._badges = this._cfg.day.map(([key, id]) => [id, badge(day, id, ...DAY[key])]);
    const yields = this._cfg.energy_today;
    this._yield = yields.length ? badge(root.querySelector(".pv"), yields[0], "Heute", "var(--hpf-pv)", ICON_YIELD) : null;
    this._flows = {}; this._pills = {}; this._panels = {};
    const c = this._cfg, missing = [];
    svg.setAttribute("role", "group");
    svg.setAttribute("aria-label", "Energiefluss im Haus");
    root.querySelector("ha-card").append(svg);
    const add = (slot, color, entity, name) => {
      const path = svg.querySelector(`#flow-${CSS_escape(slot)}`), anchor = svg.querySelector(`#label-${CSS_escape(slot)}`);
      if (path) this._flows[slot] = this._makeFlow(path, color);
      if (anchor) this._pills[slot] = this._makePill(anchor, name, entity);
      else missing.push(`label-${slot}`);
    };
    for (const s of c.pv) {
      add(s.slot, "var(--hpf-pv)", s.entity, s.name ?? s.slot);
      this._panels[s.slot] = svg.querySelector(`#panel-${CSS_escape(s.slot)}`);
    }
    this._akku = c.battery?.soc && svg.querySelector("#soc-text") ? svg.querySelector("#soc") : null;
    if (this._akku) this._clickable(this._akku, c.battery.soc);
    if (c.battery) add("battery", "var(--hpf-good)", c.battery.power ?? c.battery.charge ?? c.battery.discharge, "Speicher");
    if (c.grid) add("grid", "var(--hpf-good)", c.grid.power ?? c.grid.export ?? c.grid.import, "Netz");
    if (c.home) add("home", "var(--hpf-home)", list(c.home.entity)[0], c.home.name ?? "Haus");
    this._car = this._ev = null;
    if (c.ev) {
      const { soc, power, mode, mode_control: control } = c.ev;
      const path = svg.querySelector("#flow-ev"), anchor = svg.querySelector("#label-ev");
      if (path) this._flows.ev = this._makeFlow(path, "var(--hpf-good)");
      if (anchor) this._ev = this._makeEvBadge(anchor, power || soc, mode || control);
      else missing.push("label-ev");
      this._car = soc ? svg.querySelector("#ev-car") : null;
      if (this._car) this._clickable(this._car, soc, "akku");
    }
    if (!c.pv.length) error = `${error} Noch keine PV-Sensoren ausgewählt.`.trim();
    if (missing.length) error = `${error} In der Hauszeichnung fehlt: ${missing.join(", ")}`.trim();
    err.hidden = !error;
    err.textContent = error;
    this._built = true;
    this._last = null;
    this._update();
  }
  _makeFlow(path, color) {
    const g = document.createElementNS(NS, "g");
    g.style.setProperty("--c", color);
    for (const cls of this._cfg.lite ? ["line", "core"] : ["line", "halo", "core"]) {
      const p = document.createElementNS(NS, "path");
      p.setAttribute("d", path.getAttribute("d"));
      p.setAttribute("class", cls);
      if (cls !== "line") p.style.strokeDasharray = cls === "halo" ? "20 90" : "14 96";
      g.append(p);
    }
    path.after(g);
    return { g, dir: 0, anims: null };
  }
  /** Gruppe an der Stelle des Ankers; room = Platz nach links und rechts */
  _place(anchor, cls) {
    const g = document.createElementNS(NS, "g");
    g.setAttribute("class", cls);
    // Mit E-Auto ist das Bild breiter, die Schilder gleichen das etwas aus
    const box = anchor.ownerSVGElement.viewBox.baseVal, scale = this._cfg.ev ? 1.13 : 1, x = +anchor.getAttribute("cx");
    g.setAttribute("transform", `translate(${x} ${anchor.getAttribute("cy")}) scale(${scale})`);
    anchor.after(g);
    return { g, room: [(box.x + 3 - x) / scale, (box.x + box.width - 3 - x) / scale] };
  }
  /** Ein Badge für das E-Auto: oben Ladestand und Leistung, unten der Modus als Taste */
  _makeEvBadge(anchor, entity, mode) {
    const { g, room } = this._place(anchor, "pill ev-badge"), h = (entity ? 50 : 8) + (mode ? 42 : 0), top = -h / 2, y = top + (entity ? 50 : 4);
    g.innerHTML = `<rect class="rand" y="${top}" height="${h}" rx="9"/>` +
      (entity ? `<g class="oben"><rect class="flaeche" y="${top}" height="50" rx="9"/><text class="n" y="${top + 19}"></text><text class="v" y="${top + 42}"></text></g>` : "") +
      (mode ? `<g class="modus"><rect class="taste" y="${y}" height="36" rx="6"/><rect class="flaeche" y="${y - 2}" height="46" rx="6"/><text class="m" y="${y + 24}"></text></g>` : "");
    const q = (sel) => g.querySelector(sel);
    if (entity) this._clickable(q(".oben"), entity);
    if (mode) this._clickable(q(".modus"), () => this._changeMode());
    return { g, room, oben: q(".oben"), n: q(".n"), v: q(".v"), modus: q(".modus"), m: q(".m") };
  }
  _makePill(anchor, name, entity) {
    const { g, room } = this._place(anchor, "pill");
    g.innerHTML = `<rect x="-46" y="-25" width="92" height="50" rx="9"/><text class="n" y="-6"></text><text class="v" y="16"></text>`;
    this._clickable(g, entity);
    return { g, name, room, rect: g.querySelector("rect"), n: g.querySelector(".n"), v: g.querySelector(".v") };
  }
  _clickable(g, target, cls) {
    if (cls) g.classList.add(cls);
    g.setAttribute("role", "button");
    g.setAttribute("tabindex", "0");
    const open = typeof target === "function" ? target : () => this._moreInfo(target);
    g.addEventListener("click", open);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  }
  _setSoc(soc, watt) {
    const c = this._cfg.battery, a = this._akku, on = watt !== null && Math.abs(watt) >= this._cfg.threshold;
    const text = soc === null ? "–" : `${Math.round(soc)} %`;
    a.querySelector("#soc-text").textContent = text;
    a.setAttribute("aria-label", `Ladestand: ${text}`);
    a.style.setProperty("--soc-c", `var(--hpf-${socLevel(soc ?? 100, c.low ?? 30, c.critical ?? 15)})`);
    a.classList.toggle("entladen", on && watt < 0);
    const fill = segments(soc ?? 0), last = Math.max(0, fill.filter((v) => v > 0).length - 1);
    fill.forEach((v, i) => {
      const s = a.querySelector(`#soc-${i + 1}`);
      if (!s) return;
      s.style.fillOpacity = v > 0 ? 0.3 + 0.7 * v : 0;
      s.classList.toggle("puls", on && watt > 0 && i === last && !this._cfg.lite);
    });
  }
  /** Text eines Zustands, wenn möglich in der Übersetzung von Home Assistant */
  _stateText(id, state) {
    const st = this._hass?.states?.[id];
    if (!st || BAD.has(String(st.state).toLowerCase())) return "–";
    const v = state ?? st.state;
    return this._hass.formatEntityState?.(st, v) ?? ({ on: "Ein", off: "Aus" }[v] ?? v);
  }
  _changeMode() {
    const { mode, mode_control: control } = this._cfg.ev, id = control || mode, a = modeAction(this._hass, id);
    if (a.type === "info") return this._moreInfo(mode || id);
    if (a.type === "toggle") return this._callMode(a.domain, "toggle", id);
    const d = document.createElement("dialog");
    const title = document.createElement("h3");
    title.textContent = `Lademodus ${this._cfg.ev.name}`;
    d.append(title);
    d.setAttribute("aria-label", title.textContent);
    for (const option of a.options) {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = this._stateText(id, option);
      b.setAttribute("role", "radio");
      b.setAttribute("aria-checked", String(option === a.current));
      b.addEventListener("click", () => { d.close(); if (option !== a.current) this._callMode(a.domain, "select_option", id, { option }); });
      d.append(b);
    }
    d.addEventListener("click", (e) => { if (e.target === d) { const r = d.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close(); } });
    d.addEventListener("close", () => d.remove());
    this.shadowRoot.append(d);
    d.showModal();
    (d.querySelector("[aria-checked=true]") ?? d.querySelector("button"))?.focus();
  }
  /** Schaltet und blendet die Anzeige ab, bis der neue Zustand da ist (höchstens 10 s). Fehler meldet Home Assistant selbst. */
  async _callMode(domain, service, entity_id, data = {}) {
    const g = this._ev?.g, done = () => { clearTimeout(this._wait); g?.classList.remove("warten"); };
    g?.classList.add("warten");
    clearTimeout(this._wait);
    this._wait = setTimeout(done, 10000);
    try { await this._hass.callService(domain, service, { entity_id, ...data }); } catch { done(); }
  }
  _moreInfo(entityId) {
    if (entityId) this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId } }));
  }
  _num(v) {
    const opt = { minimumFractionDigits: 1, maximumFractionDigits: 1 };
    return v === null ? "–" : v.toLocaleString(this._hass?.locale?.language ?? "de-AT", opt);
  }
  _setPill(slot, name, value, color) {
    const p = this._pills[slot];
    if (!p) return;
    p.n.textContent = name;
    p.v.textContent = value;
    p.g.setAttribute("aria-label", `${name}: ${value}`);
    p.g.style.setProperty("--c", color ?? "transparent");
    const w = Math.max(84, name.length * 8.8 + 18, value.length * 11.6 + 18);
    p.rect.setAttribute("width", w);
    const shift = Math.max(Math.min(0, p.room[1] - w / 2), p.room[0] + w / 2); // innerhalb des Bildes bleiben
    p.rect.setAttribute("x", shift - w / 2);
    for (const t of [p.n, p.v]) t.setAttribute("x", shift);
  }
  _setFlow(slot, watt, color) {
    const f = this._flows[slot];
    if (!f) return;
    const on = watt !== null && Math.abs(watt) >= this._cfg.threshold;
    const i = on ? Math.min(1, Math.abs(watt) / 5000) : 0;
    const still = this._mq?.matches ?? false;
    f.g.setAttribute("class", `${on ? "on" : ""} ${still ? "still" : ""}`);
    f.g.style.setProperty("--i", i.toFixed(2));
    if (color) f.g.style.setProperty("--c", color);
    if (!on || still) { f.anims?.forEach((a) => a.cancel()); f.anims = null; f.dir = 0; return; }
    const dir = Math.sign(watt);
    if (!f.anims) {
      f.anims = [...f.g.querySelectorAll(".halo,.core")].map((p, k) =>
        p.animate([{ strokeDashoffset: k ? -3 : 0 }, { strokeDashoffset: (k ? -3 : 0) - 110 }], { duration: 3200, iterations: Infinity, easing: this._cfg.lite ? "steps(32)" : "linear" }));
    }
    if (dir !== f.dir) f.anims.forEach((a) => a.effect.updateTiming({ direction: dir > 0 ? "normal" : "reverse" }));
    f.dir = dir;
    f.anims.forEach((a) => a.updatePlaybackRate(0.8 + 1.2 * i));
  }
  _fmt(w) {
    if (w === null) return "–";
    const a = Math.abs(w), loc = this._hass?.locale?.language ?? "de-AT";
    return a < 1000 ? `${Math.round(a)} W` : `${(a / 1000).toLocaleString(loc, { minimumFractionDigits: 1, maximumFractionDigits: a < 9950 ? 2 : 1 })} kW`;
  }
  _updateEv(h, ev) {
    const soc = ev.soc ? readPower(h, ev.soc) : null, raw = ev.power ? readPower(h, ev.power) : null;
    const on = raw !== null && Math.abs(raw) >= this._cfg.threshold, pct = soc === null ? "–" : `${Math.round(soc)} %`;
    const level = `var(--hpf-${socLevel(soc ?? 100, ev.low ?? 30, ev.critical ?? 15)})`;
    const here = carPresent(ev, soc, on);
    this.shadowRoot.querySelector("#ev-car")?.style.setProperty("display", here ? "" : "none");
    this._flows.ev?.g.style.setProperty("display", here ? "" : "none");
    this._setFlow("ev", raw === null ? null : Math.abs(raw), "var(--hpf-good)");
    if (this._car) {
      this._car.style.setProperty("--soc-c", level);
      this._car.setAttribute("aria-label", `Ladestand ${ev.name}: ${pct}`);
      const fill = segments(soc ?? 0), last = Math.max(0, fill.filter((v) => v > 0).length - 1);
      fill.forEach((v, i) => {
        const s = this._car.querySelector(`#ev-soc-${i + 1}`);
        s.style.fillOpacity = v > 0 ? 0.3 + 0.7 * v : 0;
        s.classList.toggle("puls", on && i === last && !this._cfg.lite);
      });
    }
    const e = this._ev;
    if (!e) return;
    const value = here ? [ev.soc && pct, ev.power && this._fmt(raw)].filter(Boolean).join(" · ") : "Kein Auto";
    let mode = "";
    if (e.oben) {
      e.n.textContent = !here ? "Wallbox" : on ? `${ev.name} lädt` : ev.name;
      e.v.textContent = value;
      e.oben.setAttribute("aria-label", `${e.n.textContent}: ${value}`);
    }
    if (e.modus) {
      const text = this._stateText(ev.mode || ev.mode_control);
      if (text !== this._mode) { clearTimeout(this._wait); e.g.classList.remove("warten"); }
      this._mode = text;
      mode = modeAction(h, ev.mode_control || ev.mode).type === "info" ? text : `${text} ▾`;
      e.m.textContent = mode;
      e.modus.setAttribute("aria-label", `Lademodus: ${text}`);
    }
    e.g.style.setProperty("--c", on ? "var(--hpf-good)" : soc === null ? "var(--hpf-home)" : level);
    const w = Math.max(110, (e.oben ? e.n.textContent.length * 8.8 : 0) + 18, value.length * 11.2 + 18, mode.length * 10 + 30);
    const shift = Math.max(Math.min(0, e.room[1] - w / 2), e.room[0] + w / 2);
    for (const t of e.g.querySelectorAll("text")) t.setAttribute("x", shift);
    for (const q of e.g.querySelectorAll("rect")) {
      const pad = q.classList.contains("taste") ? 6 : 0;
      q.setAttribute("x", shift - w / 2 + pad);
      q.setAttribute("width", w - 2 * pad);
    }
  }
  _update() {
    if (!this._built || !this._hass || !this.isConnected) return;
    const h = this._hass, c = this._cfg, t = c.threshold;
    this.classList.toggle("dark", !!h.themes?.darkMode);
    const ids = [...c.pv.map((s) => s.entity), ...Object.values(c.battery ?? {}), ...Object.values(c.grid ?? {}), ...list(c.home?.entity), ...(c.ev ? [c.ev.soc, c.ev.mode, c.ev.mode_control, c.ev.power] : []), ...c.energy_today, ...c.day.map(([, id]) => id)];
    const key = ids.map((i) => h.states[i]?.state).join("|") + (h.locale?.language ?? "");
    if (key === this._last) return;
    this._last = key;

    const pv = c.pv.map((s) => readPower(h, s.entity));
    c.pv.forEach((s, i) => {
      const w = pv[i];
      this._setPill(s.slot, s.name ?? s.slot, this._fmt(w === null ? null : Math.max(0, w)), "var(--hpf-pv)");
      this._setFlow(s.slot, w === null ? null : Math.max(0, w));
      this._panels[s.slot]?.style.setProperty("--lvl", Math.min(1, Math.max(0, w ?? 0) / (s.max ?? 2000)).toFixed(2));
    });
    const total = sum(pv.map((w) => (w === null ? null : Math.max(0, w))));
    const root = this.shadowRoot;
    root.querySelector(".total .bv").textContent = this._fmt(total.value);
    const notes = total.complete ? [] : ["Leistung unvollständig"];
    if (c.energy_today.length) {
      const e = sum(c.energy_today.map((id) => readEnergy(h, id)));
      this._yield.textContent = `${this._num(e.value)} kWh`;
      if (!e.complete) notes.push("Ertrag unvollständig");
    }

    root.querySelector(".sub").textContent = notes.join(", ");
    for (const [id, el] of this._badges) el.textContent = this._num(readEnergy(h, id));

    const two = (slot, cfg, plus, minus, namePlus, nameMinus, idle, extra) => {
      const w = signed(h, cfg, plus, minus);
      const active = w !== null && Math.abs(w) >= t;
      const col = active ? (w > 0 ? "var(--hpf-good)" : "var(--hpf-warn)") : undefined;
      this._setPill(slot, `${active ? (w > 0 ? namePlus : nameMinus) : idle}${extra}`, w !== null && !active ? "Standby" : this._fmt(w), col);
      this._setFlow(slot, w, col);
    };
    if (c.battery) {
      const soc = c.battery.soc ? readPower(h, c.battery.soc) : null;
      two("battery", c.battery, "charge", "discharge", "Laden", "Entladen", "Speicher", soc === null || this._akku ? "" : ` · ${Math.round(soc)} %`);
      if (this._akku) this._setSoc(soc, signed(h, c.battery, "charge", "discharge"));
    }
    if (c.grid) two("grid", c.grid, "export", "import", "Einspeisung", "Netzbezug", "Netz", "");
    if (c.ev) this._updateEv(h, c.ev);
    if (c.home) {
      const w = sum(list(c.home.entity).map((id) => readPower(h, id)));
      const v = w.complete ? w.value : null;
      this._setPill("home", c.home.name ?? "Haus", this._fmt(v), "var(--hpf-home)");
      this._setFlow("home", v === null ? null : Math.abs(v));
    }
  }
}
const CSS_escape = (s) => globalThis.CSS.escape(String(s));

if (globalThis.customElements && !customElements.get("homebase-power-flow")) {
  customElements.define("homebase-power-flow", HomebasePowerFlow);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: "homebase-power-flow", name: "Homebase Power Flow", description: "Haus mit PV-Teilanlagen, Speicher, Netz und Verbrauch" });
  console.info(`homebase-power-flow ${VERSION}`);
}
