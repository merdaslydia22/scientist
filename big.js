function find(star){
    let box= document.getElementById("star");
    if(star==="red giant"){
        box.innerHTML=`
        <img src="red.jpg" alt="red">
        <p> red giant is a type of star and one of the biggest stars in our solar system, even bigger then
        sun , has used up most of hyderogen in its core, the star expands and becomes much larger than before, and also there is a theory
        that says that the sun will be a red giant in the future </p>
        `;

    }
    if(star==="sun"){
        box.innerHTML=`
        <img src="sun.jpg" alt="sun">
        <p> the sun is a star at the center of our solar system,
        it provides light and heat to earth and is the main source of energy for life,the sun is a mediun-sized yellow star.
        </p>
        `;
    }
    if(star==="sirius"){
        box.innerHTML=`
        <img src="sirius.jpg" alt="sirius">
        <p> sirius is the brightest star in the night sky,
        it is located in the contellation canis major and its often called the dog star,
        sirius is about 8.6 light-years away from earth. </p>
        `;
    }
    if(star==="polaris"){
        box.innerHTML=`
        <img src="polaris.jpg" alt="polaris">
        <p> polaris , also known as the north star, is located near to the north celestial pole,
        it is famous for helping people and travlers and sailors find north, polaris appears almost fixed in the night sky.
        </p>
        `;
    }













}