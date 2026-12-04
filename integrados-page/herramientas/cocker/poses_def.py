# ---------- Echado (esfinge): cabeza baja 450 px, anca corrida a la derecha, patas adelante
if 'echado' in poses:
    lz = Lienzo()
    AX = 90  # corrimiento del anca
    # Detrás de las patas delanteras
    lz.forma([(20, 1300), (300, 1270), (470, 1290), (470, 1405), (20, 1405)], 1)
    # Torso: pecho bajo el mentón, cruz, lomo, anca y piso
    lz.forma([(300, 880), (430, 850), (600, 900), (720, 950), (840, 960), (960, 985), (1080, 1010),
              (1150, 1060), (1165 + 10, 1130), (1190, 1215), (1198, 1300), (1185, 1405), (500, 1405),
              (300, 1300), (200, 1280), (250, 1220), (270, 1100)], 1)
    # Montura de rosa medio: cubre cruz y lomo y baja con borde ondulado, como en el sentado
    lz.forma([(540, 890), (720, 945), (840, 952), (960, 978), (1070, 1003), (1130, 1045), (1120, 1095),
              (1050, 1112), (990, 1105), (930, 1135), (860, 1172), (770, 1182), (690, 1160), (610, 1090), (560, 990)],
             2, solo_sobre=(1,))
    # Muslo y línea de la pata trasera: piezas del dibujo oficial
    lz.pegar(cuerpo, comp_medio(950, 1300), dx=AX)
    lz.pegar(lab0, comp_tinta(922, 1233, 1073, 1404), dx=AX)
    # Patas delanteras con sus dedos: la franja de las patitas del dibujo oficial, adelantada
    patas = rect(170, 1285, 610, 1415) & (cuerpo > 0) & ~comp_tinta(318, 886, 405, 1310) & ~comp_tinta(526, 958, 635, 1293)
    lz.pegar(cuerpo, patas, dx=-170)
    # Antebrazo: línea que separa la pata de adelante del pecho
    lz.trazo([(520, 1225), (430, 1268), (330, 1290), (230, 1296)], 15)
    exportar(lz, 'echado')

# ---------- De pie: las cuatro patas son columnas rectas con el pie oficial (sus dedos)
if 'depie' in poses:
    RX = -70  # anca y patas traseras: cuerpo más corto que el echado
    DL = -115  # pata delantera lejana: un poco más adelante que la cercana, detrás del pecho
    capas_extra = {}
    def talon(lz, dx, x0):
        """Talón redondeado que tapa el corte recto del pie."""
        lz.forma([(x0 - 60 + dx, 1292), (x0 + dx, 1305), (x0 + 14 + dx, 1355), (x0 + dx, 1405), (x0 - 70 + dx, 1405)], 1)
    pie = rect(455, 1285, 590, 1415) & (cuerpo > 0)
    def delantera(lz, dx, linea):
        """Pata delantera estirada: arranca dentro del pecho (y = 900, punto de giro en CSS) y baja
        recta hasta el pie oficial. Con línea, el borde delantero de la cercana la separa de la lejana."""
        lz.forma([(445 + dx, 900), (565 + dx, 895), (578 + dx, 990), (572 + dx, 1110), (582 + dx, 1215),
                  (592 + dx, 1300), (590 + dx, 1405), (470 + dx, 1405), (460 + dx, 1300), (452 + dx, 1190),
                  (446 + dx, 1060), (438 + dx, 960)], 1)
        talon(lz, dx, 598)
        lz.pegar(cuerpo, pie, dx=dx)
        if linea:
            lz.trazo([(446 + dx, 985), (455 + dx, 1090), (460 + dx, 1190), (464 + dx, 1284)], 16)
    lz = Lienzo(); delantera(lz, DL, False); capas_extra['pata-dl'] = lz
    lz = Lienzo(); delantera(lz, 0, True); capas_extra['pata-dc'] = lz
    def trasera(lz, dx, mancha):
        lz.forma([(990 + dx, 880), (1100 + dx, 850), (1190 + dx, 900), (1190 + dx, 1040), (1160 + dx, 1170),
                  (1168 + dx, 1295), (1160 + dx, 1400), (1050 + dx, 1405), (1040 + dx, 1295), (1050 + dx, 1180),
                  (1000 + dx, 1060)], 1)
        talon(lz, 600 + dx, 598)
        lz.pegar(cuerpo, pie, dx=600 + dx)
        if mancha:
            lz.forma([(1030 + dx, 900), (1120 + dx, 870), (1185 + dx, 920), (1180 + dx, 1040), (1140 + dx, 1120),
                      (1080 + dx, 1110), (1040 + dx, 1010)], 2, solo_sobre=(1,))
            lz.trazo([(1015 + dx, 960), (1035 + dx, 1090), (1075 + dx, 1200), (1090 + dx, 1295)], 16)
    lz = Lienzo(); trasera(lz, RX, True); capas_extra['pata-tc'] = lz
    lz = Lienzo(); trasera(lz, RX - 80, False); capas_extra['pata-tl'] = lz
    # Cola de pie: la misma paleta del dibujo, levantada
    lz = Lienzo()
    lz.forma([(1150 + RX, 900), (1175 + RX, 840), (1215 + RX, 790), (1265 + RX, 760), (1300 + RX, 775),
              (1295 + RX, 830), (1250 + RX, 880), (1200 + RX, 930)], 2)
    capas_extra['cola'] = lz
    # Torso: pecho, lomo horizontal, panza, anca. Sube hasta detrás de la cabeza para que no quede hueco
    # bajo el mentón con la cabeza en su altura de pie (CSS: translate(-40px, 100px)).
    lz = Lienzo()
    lz.forma([(290, 540), (440, 530), (560, 680), (600, 740), (760, 790), (900, 790), (1040 + RX, 800), (1140 + RX, 830),
              (1195 + RX, 900), (1190 + RX, 1010), (1120 + RX, 1060), (1000 + RX, 1040), (860, 1010), (700, 1020),
              (600, 1030), (420, 1040), (280, 1015), (215, 900), (235, 790)], 1)
    lz.forma([(540, 720), (700, 775), (850, 780), (1000 + RX, 790), (1110 + RX, 815), (1160 + RX, 860),
              (1130 + RX, 930), (1060 + RX, 950), (980 + RX, 945), (910 + RX, 985), (830, 1010), (740, 1000),
              (660, 960), (590, 880), (560, 790)], 2, solo_sobre=(1,))
    capas_extra['torso'] = lz
    for k, v in capas_extra.items():
        exportar(v, 'depie-' + k)
