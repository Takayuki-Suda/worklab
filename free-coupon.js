// 無料クーポン（各講座先着100名）の期間だけ、Udemyの案内を無料のリンクに替える。
// 2027年1月20日12:00（日本時間）を過ぎると何もしないので、HTMLに書いてあるもとの案内に自動で戻る。
(function(){
  if(new Date()>=new Date("2027-01-20T12:00:00+09:00"))return;
  var codes={
    "chatgpt-excel-order-check-jp":"JUCHU-FREE100",
    "excel-power-query-csv-sales":"PQ-FREE100",
    "software-testing-coupon-boundary-values":"TESTCASE-FREE100",
    "chatgpt-claude-meeting-minutes":"GIJIROKU-FREE100",
    "python-csv-reconciliation":"PYCSV-FREE100",
    "excel-inventory-reorder-formulas":"ZAIKO-FREE100",
    "generative-ai-test-design-booking":"AITEST-FREE100",
    "chatgptexcel-vbapdf":"VBAPDF-FREE100"
  };
  window.wlFree=function(url){
    var m=/udemy\.com\/course\/([^\/?]+)/.exec(url),code=m&&codes[m[1]];
    if(!code)return url;
    var u=new URL(url);u.searchParams.set("couponCode",code);return u.href;
  };
  document.querySelectorAll('a[href*="udemy.com/course/"]').forEach(function(a){a.href=window.wlFree(a.href)});
  document.querySelectorAll(".wl-coupon").forEach(function(e){e.hidden=true});
  document.querySelectorAll(".wl-freenote").forEach(function(e){e.hidden=false});
})();
