const DEF={theme:"dark",showTimer:true,shuffle:true,instant:true};
function getSettings(){try{return Object.assign({},DEF,JSON.parse(localStorage.getItem("jv_settings")))}catch(e){return{...DEF}}}
function saveSettings(s){localStorage.setItem("jv_settings",JSON.stringify(s))}
function applyTheme(){document.documentElement.dataset.theme=getSettings().theme}
applyTheme();
