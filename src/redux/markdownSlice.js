import { createSlice } from "@reduxjs/toolkit";

const SAMPLE_MARKDOWN = `
# Heading

## Sub_heading

### Another deeper Heading

Paragraphs are separated by a blank line.

Leave 2 spaces at the end of a line to do a line break.

Text attributes *italic*, **bold**, \`monospace\`, ~~strikethrough~~.

Shopping list:
* apples
* oranges
* pears

Number list:
* apples
* oranges
* pears

> The rain-not the reign-in Spain.

-Herman Fassett
`;

// Başalangıç stati
const initialState = {
    text: "",
};

// MArkdown ile ilgili şeylerin toplamı burada olur adı, başlangıç durumu, durum değişince ne olacagı.  Reducers kullanıcı birşeyler yazdıkça laışır  ne zaman çalışıp ne olacagını yönetiriz. action.payload -kullanıcının yazdıgı markdown metni.

const markdownSlice = createSlice ({
    name: "markdown",
    initialState,
    reducers: {
        setText: (state, action) => {
            state.text = action.payload;
        },

        // Soru işareti butonuna bastıgımızda çalışır.

        loadSample: (state) => {
            state.text = SAMPLE_MARKDOWN;
        },
    },
});

// Reducer içindeki actionları dışarı çıkartıyoruz
export const { setText, loadSample } = markdownSlice.actions; 
export default markdownSlice.reducer;