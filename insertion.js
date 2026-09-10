async function insertion(){
    console.log('In insertion()');
    cancelRequested = false;
    const ele = document.querySelectorAll(".bar");
    if(ele.length === 0) return;
    
    // color
    ele[0].style.background = 'green';
    for(let i = 1; i < ele.length; i++){
        if(isCancelled()) return;
        console.log('In ith loop');
        let j = i - 1;
        let key = ele[i].style.height;
        // color
        ele[i].style.background = 'blue';

        await waitforme(delay);
        if(isCancelled()) return;

        while(j >= 0 && (parseInt(ele[j].style.height) > parseInt(key))){
            if(isCancelled()) return;
            console.log('In while loop');
            // color
            ele[j].style.background = 'blue';
            ele[j + 1].style.height = ele[j].style.height;
            j--;

            await waitforme(delay);
            if(isCancelled()) return;

            // color sorted region
            for(let k = i; k >= 0; k--){
                ele[k].style.background = 'green';
            }
        }
        ele[j + 1].style.height = key;
        // color all processed elements green
        for(let k = 0; k <= i; k++){
            ele[k].style.background = 'green';
        }
    }
}

const inSortbtn = document.querySelector(".insertionSort");
inSortbtn.addEventListener('click', async function(){
    disableSortingBtn();
    disableSizeSlider();
    disableNewArrayBtn();
    await insertion();
    enableSortingBtn();
    enableSizeSlider();
    enableNewArrayBtn();
});
