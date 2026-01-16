# Markdown Previewer (Redux)

Bu proje, Patika.dev Redux eğitimi kapsamında geliştirilmiş bir Markdown Ön İzleyici (Markdown Previewer) uygulamasıdır.

# Projenin Amacı

Bu uygulamanın amacı, kullanıcıdan alınan Markdown formatındaki metni Redux kullanarak merkezi bir state içinde yönetmek ve bu metni anlık olarak HTML ön izlemesine dönüştürmektir.

# Proje özellikle:
	•	Redux mantığını kavramak
	•	State yönetimini component dışına taşımak
	•	Kullanıcı etkileşimlerini Redux üzerinden kontrol etmek

amacıyla geliştirilmiştir.

# Özellikler
	•	Markdown formatında metin yazma
	•	Yazılan içeriğin anlık HTML ön izlemesini görme
	•	Sağ üstteki ? butonuna basıldığında örnek Markdown içeriği yükleme
	•	Redux Toolkit ile merkezi state yönetimi
	•	Sade ve anlaşılır kullanıcı arayüzü

# Kullanılan Teknolojiler
	•	React
	•	Redux Toolkit
	•	React Redux
	•	Markdown dönüştürme kütüphanesi

# Uygulama Mantığı
	•	Markdown metni Redux store içinde tutulur.
	•	Kullanıcı yazı yazdıkça state güncellenir.
	•	Ön izleme alanı, Redux state’teki veriye göre otomatik olarak yeniden render edilir.
	•	Örnek içerik butonu, Redux üzerinden hazır bir markdown metnini state’e yükler.

# Kurulum ve Çalıştırma
   npm install
   npm run dev
    

# Notlar
Bu proje, Redux öğrenme sürecinde pratik yapmak ve state yönetimini daha iyi kavramak amacıyla hazırlanmıştır.
Görsel tasarımdan çok, mantık ve veri akışı ön planda tutulmuştur.
