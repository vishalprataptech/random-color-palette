const theme = document.getElementById('theme')
const formate = document.getElementById('color-formate')
const generate = document.getElementById('generate')
const palettes = document.getElementById('palettes')

// theme

const body = document.querySelector('body')
const toggleButton = document.getElementById('toggle-btn')

body.classList.add('class','dark')

toggleButton.addEventListener('click',()=>{
  const value =  body.classList.toggle('dark')
   if(value){
    toggleButton.innerText = 'Toggle To Light'
   }else {
    toggleButton.innerText = 'Toggle To Dark'
   }
})

// color palette

paletteGenerator()

function rgbGenerator (theme){
    if(theme.value === 'light'){
    const range = 255 - 155
    const r = Math.floor(155 + Math.random()*range);
    const g =Math.floor(155 + Math.random()*range);
    const b = Math.floor(155 + Math.random()*range);
    return {r,g,b}
    }

 if(theme.value === 'dark'){
const range =  130 - 0

    const r = Math.floor(0 + Math.random()*range);
    const g = Math.floor(0 + Math.random()*range);
    const b = Math.floor(0 + Math.random()*range);
    return {r,g,b}
    }
    if(theme.value === 'random'){
const range = 255 - 0

    const r = Math.floor(0 + Math.random()*range);
    const g = Math.floor(0 + Math.random()*range);
    const b = Math.floor(0 + Math.random()*range);
    return {r,g,b}
    }
}

function rgbToHex ({r,g,b}){
const toHex = (n) => Math.max(0, Math.min(255, n)).toString(16).padStart(2, '0');
return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function colorGenerator (formate){
    const {r,g,b}=  rgbGenerator(theme)
    const hex = rgbToHex({r,g,b})
   if(formate.value === 'hex'){
  return `${hex}`
   }

   if(formate.value === 'rgb'){
   return `rgb(${r},${g},${b})`
   }
}

async function writeClipboardText (text){
try {
    await navigator.clipboard.writeText(text)
} catch (error) {
    console.log(error.message)
}
}


async function paletteGenerator (){
    const div1 = document.createElement('div')
    const span1 = document.createElement('span')
    const palette1 = colorGenerator(formate)
    div1.style.backgroundColor = `${palette1}`
    span1.innerText = palette1
    div1.appendChild(span1)
    palettes.appendChild(div1)
    div1.addEventListener('click',async ()=>{
         await writeClipboardText(`${palette1}`)
         span1.innerText = 'Copied'
         setTimeout(()=>{
         span1.innerText = palette1
         },1000)
        })

    const div2 = document.createElement('div')
    const span2 = document.createElement('span')
    const palette2 = colorGenerator(formate)
    div2.style.backgroundColor = `${palette2}`
    span2.innerText = palette2
    div2.appendChild(span2)
    palettes.appendChild(div2)
     div2.addEventListener('click',async ()=>{
         await writeClipboardText(`${palette2}`)
         span2.innerText = 'Copied'
         setTimeout(()=>{
         span2.innerText = palette2
         },1000)
        })

    const div3 = document.createElement('div')
    const span3 = document.createElement('span')
    const palette3 = colorGenerator(formate)
    div3.style.backgroundColor = `${palette3}`
    span3.innerText = palette3
    div3.appendChild(span3)
    palettes.appendChild(div3)
    div3.addEventListener('click',async ()=>{
         await writeClipboardText(`${palette3}`)
         span3.innerText = 'Copied'
         setTimeout(()=>{
         span3.innerText = palette3
         },1000)
        })

    const div4 = document.createElement('div')
    const span4 = document.createElement('span')
    const palette4 = colorGenerator(formate)
    div4.style.backgroundColor = `${palette4}`
    span4.innerText = palette4
    div4.appendChild(span4)
    palettes.appendChild(div4)
    div4.addEventListener('click',async ()=>{
         await writeClipboardText(`${palette4}`)
         span4.innerText = 'Copied'
         setTimeout(()=>{
         span4.innerText = palette4
         },1000)
        })
    
    return 
    
}

generate.addEventListener('click',()=>{
palettes.innerHTML = ''
paletteGenerator()
})

generate.addEventListener('keydown',(e)=>{
    if(e.code === 'Enter'){
        palettes.innerHTML = ''
   paletteGenerator()
    }
})