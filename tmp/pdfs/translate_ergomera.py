# coding: utf-8
import fitz, os
ROOT='C:/Workspace/aloha'
SRC='C:/Users/ilia.brykin/Downloads/WhatsApp Image 2026-11-30 at 12.25.21.jpeg'
REG='C:/Windows/Fonts/arial.ttf'
BOLD='C:/Windows/Fonts/arialbd.ttf'
NAVY=(.035,.16,.28)
INK=(.08,.09,.11)
BG=(248/255,249/255,251/255)
items=[]
def item(rect,ru,de,size=13,bold=False,align=0,color=None):
    items.append((rect,ru,de,size,bold,align,color or (NAVY if bold else INK)))

item((23,24,402,69),'ЭРГОМЕРА-160.04 L','ERGOMERA-160.04 L',39,True)
item((24,75,350,98),'СЧЁТЧИК ИМПУЛЬСОВ','IMPULSZÄHLER',18,True)
item((24,111,319,189),'Автономный контроллер телеметрии\nдля сбора, архивирования и передачи данных\nот счётчиков и датчиков через\nсети GSM/GPRS.','Autarker Telemetrie-Controller\nzur Erfassung, Speicherung und Übertragung\nvon Zähler- und Sensordaten\nüber GSM/GPRS-Netze.',14)

item((82,223,285,241),'УЧЁТ ИМПУЛЬСОВ','IMPULSERFASSUNG',13,True)
item((82,245,281,295),'Подключение счётчиков\nводы, тепла, газа и других\nприборов с импульсным выходом','Anschluss von Wasser-, Wärme-,\nGaszählern und weiteren Geräten\nmit Impulsausgang',12)
item((82,307,285,324),'ДИСКРЕТНЫЕ ВХОДЫ','DIGITALE EINGÄNGE',13,True)
item((82,328,281,391),'Контроль состояния оборудования,\nдатчиков затопления, открытия\nдверей и других аварийных\nсигналов','Überwachung von Anlagen,\nÜberflutungs- und Türsensoren\nsowie weiteren Störmeldungen',12)
item((82,406,286,425),'ИЗМЕРЕНИЕ ДАВЛЕНИЯ','DRUCKMESSUNG',13,True)
item((82,430,281,481),'Подключение датчика давления\nТЕНЗОМ для мониторинга\nпараметров сети','Anschluss eines TENZOM-\nDrucksensors zur Überwachung\nder Netzparameter',12)
item((82,492,286,510),'АРХИВИРОВАНИЕ ДАННЫХ','DATENSPEICHERUNG',13,True)
item((82,514,281,580),'Энергонезависимая память\nсохраняет данные и события\nдаже при отсутствии питания\nи связи','Nichtflüchtiger Speicher erhält\nDaten und Ereignisse auch\nbei Ausfall von Stromversorgung\nund Verbindung.',12)
item((82,590,286,609),'ПЕРЕДАЧА GSM/GPRS','GSM/GPRS-ÜBERTRAGUNG',13,True)
item((82,613,282,665),'Передача данных в диспетчерские\nи информационные системы через\nсети GSM/GPRS','Datenübertragung an Leit- und\nInformationssysteme über\nGSM/GPRS-Netze',12)
item((82,674,286,692),'2 SIM-КАРТЫ','2 SIM-KARTEN',13,True)
item((82,695,282,741),'Основная и резервная SIM-карты\nдля обеспечения надёжной\nсвязи','Haupt- und Reserve-SIM-Karte\nfür eine zuverlässige\nVerbindung',12)

item((805,40,1024,64),'ОСНОВНЫЕ ПРЕИМУЩЕСТВА','WICHTIGSTE VORTEILE',17,True)
item((849,85,1025,121),'Автономная работа\nи архивирование','Autarker Betrieb\nund Datenspeicherung',13)
item((849,148,1025,171),'Телеметрия GSM/GPRS','GSM/GPRS-Telemetrie',13)
item((849,195,1025,236),'2 SIM-карты\nдля резервирования связи','2 SIM-Karten\nfür Verbindungsredundanz',13)
item((849,258,1025,299),'Контроль давления\nТЕНЗОМ','Drucküberwachung\nmit TENZOM',13)
item((849,318,1025,359),'2 дискретных\nсигнальных входа','2 digitale\nSignaleingänge',13)
item((849,385,1025,412),'Защита корпуса IP67','Gehäuseschutzart IP67',13)
item((805,465,1025,486),'ПИТАНИЕ','STROMVERSORGUNG',17,True)
item((849,501,1025,553),'Автономное питание\nизмерительной части\n3,6 В','Autarke Versorgung\ndes Messteils\n3,6 V',13)
item((849,573,1025,615),'Питание модуля связи\n4,2 В','Versorgung des\nKommunikationsmoduls: 4,2 V',13)
item((849,633,1025,672),'Внешнее питание\n8...30 В','Externe Versorgung\n8...30 V',13)

item((402,337,679,359),'Счётчик импульсов / GSM-модем','Impulszähler / GSM-Modem',14,False,1,(1,1,1))
item((414,309,638,332),'ЭРГОМЕРА-160.04','ERGOMERA-160.04',19,True,color=(.03,.03,.03))
item((398,738,625,759),'ПОДКЛЮЧЕНИЕ','ANSCHLUSS',18,True,1)
item((29,784,176,802),'1. СЧЁТНЫЙ ВХОД','1. ZÄHLEREINGANG',11,True,1)
item((30,811,175,842),'Импульсные счётчики\nводы, тепла, газа','Impulszähler für\nWasser, Wärme und Gas',11,False,1)
item((208,784,359,802),'2. ДИСКРЕТНЫЕ ВХОДЫ','2. DIGITALE EINGÄNGE',11,True,1)
item((213,809,358,828),'Контроль состояния и аварий','Zustands- und Störungsüberwachung',10,False,1)
item((258,843,360,871),'Сигнал 1\n(напр., открытие дверей)','Signal 1\n(z. B. Türöffnung)',10)
item((258,928,360,956),'Сигнал 2\n(напр., затопление)','Signal 2\n(z. B. Überflutung)',10)
item((610,786,724,817),'3. ВХОД ДАТЧИКА\nДАВЛЕНИЯ','3. EINGANG FÜR\nDRUCKSENSOR',11,True,1)
item((618,830,721,866),'Датчик давления\nТЕНЗОМ','Drucksensor\nTENZOM',12,False,1)
item((862,770,1023,788),'ОБЛАЧНЫЙ СЕРВЕР','CLOUD-SERVER',12,True,1)
item((850,791,1026,809),'Диспетчерская система / SCADA','Leitsystem / SCADA',10,False,1)
item((855,1018,1029,1035),'ДИСПЕТЧЕР / ОПЕРАТОР','LEITSTELLE / BEDIENER',11,True,1)

item((78,1040,593,1058),'ДИСКРЕТНЫЕ ВХОДЫ: БЕЗОПАСНОСТЬ И АВАРИИ','DIGITALE EINGÄNGE: SICHERHEIT UND STÖRUNGEN',14,True)
item((36,1070,295,1088),'Сигнал 1 - открытие дверей / люка','Signal 1 - Öffnung von Tür / Luke',11,True)
item((135,1097,291,1200),'Контроль несанкционированного\nдоступа к:\n• камерам и колодцам\n• шкафам автоматики\n• узлам учёта воды\n• насосным станциям\n• тепловым пунктам','Überwachung unbefugten\nZugangs zu:\n• Kammern und Schächten\n• Automatikschaltschränken\n• Wassermessstellen\n• Pumpstationen\n• Wärmeübergabestationen',10)
item((316,1070,587,1088),'Сигнал 2 - затопление','Signal 2 - Überflutung',11,True)
item((411,1097,593,1198),'Оперативное обнаружение:\n\n• затопления колодцев\n• подтопления узлов учёта\n• аварийных утечек воды\n• проникновения грунтовых вод','Schnelle Erkennung von:\n\n• überfluteten Schächten\n• überfluteten Messstellen\n• Wasserlecks bei Störungen\n• eindringendem Grundwasser',10)
item((67,1216,293,1247),'Событие при открытии -\nнемедленное уведомление диспетчера','Bei Öffnung:\nsofortige Meldung an die Leitstelle',10,False,1)
item((330,1216,595,1247),'Событие при затоплении -\nнемедленное уведомление диспетчера','Bei Überflutung:\nsofortige Meldung an die Leitstelle',10,False,1)
item((698,1056,960,1078),'ВОЗМОЖНОСТИ','FUNKTIONEN',15,True,1)
features_ru=['Учёт импульсов от счётчиков','Контроль дискретных сигналов','Измерение и контроль давления','Архивирование данных и событий','Передача данных через GSM/GPRS','2 SIM-карты для резервирования связи','Автономная работа и энергонезависимая память']
features_de=['Impulserfassung von Zählern','Überwachung digitaler Signale','Druckmessung und -überwachung','Speicherung von Daten und Ereignissen','Datenübertragung über GSM/GPRS','2 SIM-Karten für Verbindungsredundanz','Autarker Betrieb und nichtflüchtiger Speicher']
for i,(ru,de) in enumerate(zip(features_ru,features_de)):
    item((670,1087+i*22,1024,1107+i*22),ru,de,11)

item((381,1271,598,1293),'ИНТЕГРАЦИЯ В СИСТЕМУ','SYSTEMINTEGRATION',17,True,1)
item((66,1382,169,1414),'СЧЁТЧИКИ\nИ ДАТЧИКИ','ZÄHLER\nUND SENSOREN',10,True,1)
item((241,1382,360,1414),'ЭРГОМЕРА-160.04\nКонтроллер телеметрии','ERGOMERA-160.04\nTelemetrie-Controller',10,True,1)
item((412,1382,535,1401),'СЕТЬ GSM/GPRS','GSM/GPRS-NETZ',10,True,1)
item((588,1382,722,1401),'СЕРВЕР СБОРА ДАННЫХ','DATENERFASSUNGSSERVER',10,True,1)
item((794,1292,1027,1308),'SCADA / ДИСПЕТЧЕРСКАЯ СИСТЕМА','SCADA / LEITSYSTEM',11,True,1)
item((802,1310,1027,1330),'Веб-кабинет / Мобильные уведомления','Webportal / Mobile Benachrichtigungen',11,False,1,NAVY)
item((89,1440,201,1474),'IP67\nНадёжный корпус','IP67\nRobustes Gehäuse',11,False,color=NAVY)
item((250,1440,356,1474),'USB\nКонфигурация','USB\nKonfiguration',11,False,color=NAVY)
item((405,1440,498,1474),'Архив данных\nи событий','Daten- und\nEreignisarchiv',11,False,color=NAVY)
item((547,1440,701,1474),'Работа без связи\nи питания','Betrieb ohne Verbindung\nund Stromversorgung',11,False,color=NAVY)
item((762,1440,1019,1474),'Простое внедрение\nи эксплуатация','Einfache Implementierung\nund Bedienung',11,False,color=NAVY)

def create(lang):
    d=fitz.open(); p=d.new_page(width=1054,height=1492)
    p.insert_image(p.rect,filename=SRC)
    for clear in [(79,219,287,744),(847,82,1027,417),(847,497,1027,676)]:
        p.draw_rect(fitz.Rect(clear),fill=BG,color=None)
    sizes=[]
    for rect,ru,de,sz,bold,align,color in items:
        r=fitz.Rect(rect); text=ru if lang=='RU' else de
        bg=BG
        if rect[1]==337: bg=NAVY
        padding=0 if rect[1] in [309,337] else 3.5
        mask=fitz.Rect(r.x0-padding,r.y0-padding,r.x1+padding,r.y1+padding)
        p.draw_rect(mask,fill=bg,color=None)
        s=sz
        while s>=5:
            sh=p.new_shape()
            rem=sh.insert_textbox(r,text,fontname='bold' if bold else 'regular',fontfile=BOLD if bold else REG,fontsize=s,lineheight=1.13,color=color,align=align)
            if rem>=0:
                sh.commit(); sizes.append(s); break
            s-=.15
        else: raise ValueError(text)
    # Scale the image and real text together to a standard A4 page.
    final=fitz.open(); q=final.new_page(width=595.276,height=841.89)
    q.show_pdf_page(q.rect,d,0)
    final.set_metadata({'title':'ERGOMERA-160.04 L - '+('Русский' if lang=='RU' else 'Deutsch'),'subject':'Translated product leaflet'})
    path=f'{ROOT}/output/pdf/Ergomera_160_04_{lang}.pdf'
    final.save(path,garbage=4,deflate=True)
    final.close(); d.close()
    check=fitz.open(path)
    assert len(check)==1 and len(check[0].get_text())>2000
    check[0].get_pixmap(matrix=fitz.Matrix(2,2)).save(f'{ROOT}/tmp/pdfs/ergomera_{lang}.png')
    print(lang,'text characters',len(check[0].get_text()),'min font',round(min(sizes),2))

os.makedirs(ROOT+'/output/pdf',exist_ok=True)
create('RU'); create('DE')
