import { marked } from 'marked';
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setText, loadSample } from '../redux/markdownSlice';


/* 
 Bu componentin görevi nedir? 
 - Redux'tan markdown texti okur (useSelector)
 - Sol tarafta textarea ile texti değiştirir (dispatch(setText))
 - Sağ tarafta markdown'ı HTML'e çevirip ön izler (marked)
 - Sağ üstteki ? butonu ile örnek markdown yükler (dispatch(loadSample))
*/


function MarkdownPreviewer() {

    const dispatch = useDispatch(); // Redux'a veri göndermek için 

    const text = useSelector((state) => state.markdown.text); // Redux'taki state.text değerini okuyoruz.

    /*
        Kullanıcı textarea yazdıkça çalışacak fonksiyon
        - e.target.value: kullanıcının yazdıgı metin 
        -dispatch(setText(...)). Redux'taki texti günceller 
    */

        const handleChange = (e) => {
            dispatch(setText(e.target.value));
        };

        // ? Sağ üstteki butonu
        const handleLoadSample = () => {
            dispatch(loadSample());
        };

        // Markdown HTML dönüşümü

        const html = marked.parse(text || "");

  return (
    <div className='container'>
        <div className='header'>
            <h1>Markdown Previewer</h1>

            <button className='help-btn' onClick={handleLoadSample} title='Örnek Göster'>?</button>
        </div>

        <div className='gird'>

            <div className='panel'>
                <h2>Markdown</h2>
                <textarea
                    value={text}
                    onChange={handleChange}
                    placeholder='Mrkdown metnini buraya yaz...'
                />
            </div>

            {/* Sağ tarafa ön izleme */}
            <div className='panel'>
                <h2>Ön İzleme</h2>

                 {/* 
                    - dangerouslySetInnerHTML:
                    - HTML string'i ekrana basmak için kullanılır
                    - Burada markdown'ı HTML'e çevirdiğimiz için mecburen bunu kullanıyoruz
               */}

               <div
                className='Preview'
                dangerouslySetInnerHTML = {{ __html: html }} 
                />         
            </div>
        </div>
    </div>
  );
}

export default MarkdownPreviewer
