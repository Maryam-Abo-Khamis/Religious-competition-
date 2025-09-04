let li =document.querySelectorAll("li")
let sec0=document.createElement('div')
let sec1=document.createElement('div')
let sec2=document.createElement('div')
let sec3=document.createElement('div')
let sec4=document.createElement('div')
let parent =document.querySelector(".parent")

let start=1,end=30,q=3;

sec2.innerHTML=
`<article class="sec1" dir='rtl'>
    <div class="container">
    <header class="sec1">نماذج الاختبار </header>
    <hr>
    <p class="sec1"> عرض نماذج اختبار في حفظ القرآن الكريم بمسابقة تعاهدوا القرءان فأنه شفيعكم</p>
    <div class="content-sec1">
        <div class="classfied">
            <label for="" dir="">حدد الفئة</label>
            <select name="type" id="" class="sec1">
                <option value="">القرءان الكريم كاملا</option>
                <option value="">الخمس والعشرون جزءا الأخيرة</option>
                <option value="">الخمسة والعشرون جزءا الأولى</option>
                <option value="">العشرون جزءا الأخيرة</option>
                <option value="">العشرون جزءا الأولى</option>
                <option value="">الأجزاء الخمسة عشر الأخيرة </option>
                <option value="">الأجزاء الخمسة عشر الأولى </option>
                <option value="">الأجزاء العشرة الأخيرة</option>
                <option value="">الأجزاء العشرة الأولى</option>
            </select>
        </div>    

    <div class="set-line">
        <div class="lines"> عدد سطور السؤال</div>
        <div class="before">&gt;</div>
            <div class="count-line">
                من 05 الى 07 أسطر
                من 08 الى 10 أسطر
                من 13 الى 15 أسطر
            </div>
        <div class="after">&lt;</div>
        
    </div>
    <div class="links">
        <ul>
            <li>انشاء نموذج اختبار</li>
            <li>تحميل أسئلة فقط</li>
            <li>تحميل اسئلة واجابة</li>
            <li>تحميل نموذج اختبار</li>
        </ul>
    </div>
    </div>

    </article>
    <footer class="sec1">الحقوق محفوظة &copy;وزارة الاوقاف والشؤون الاسلامية </footer>
`
sec0.className='sec0'
sec1.className='sec1'
// sec2.className='sec2'
sec3.className='sec3'
sec4.className='sec4'
sec0.textContent=`we will set content sec0 here`
sec1.textContent=`we will set content sec1 here`
sec3.textContent=`we will set content sec3 here`
sec4.textContent=`we will set content sec4 here`
let indent=0;

document.addEventListener('click',function(e){
    let count=document.querySelector('.count-line')
    if(e.target.className==="before"){
    if(indent!==-344){
        console.log("hello")
        indent=indent-172;
        console.log(indent)

        count.style.cssText=`text-indent:${indent}px`
    }}
    if(e.target.className==="after"){
        if(indent!==0){
            console.log("hello")
            indent=indent+172;
            console.log(indent)
    
            count.style.cssText=`text-indent:${indent}px`
        }}
})
window.onload=function(){
    li[2].style.cssText="  box-shadow: 0px 2px 14px 5px #fff;"
   parent.append(sec2);
}
const ul={
    'sec0':sec0,
    'sec1':sec1,
    'sec2':sec2,
    'sec3':sec3,
    'sec4':sec4,
}
li[0].onclick=function(e){
    target=e.target;
    target.style.cssText="box-shadow: 0px 2px 14px 5px #fff;"
}
li[0].parentElement.addEventListener('click',function(e){
    li.forEach(function(l){
        if(l.tagName!=='ul'){
        l.style.cssText="box-shadow: 0 0 0 0 #fff;"
    }})
   target= e.target
   target.style.cssText="box-shadow: 0px 2px 14px 5px #fff;"
   let sec=target.className
    parent.children[0].remove()
    parent.append(ul[target.className])
    
   
})