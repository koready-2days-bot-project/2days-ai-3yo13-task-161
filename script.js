document.addEventListener('DOMContentLoaded',function(){function isUserPage(){var p=location.pathname;return p.endsWith('index.html')||p==='/'||p.endsWith('/')}
if(isUserPage()){
  var form=document.getElementById('orderForm');
  var errorEl=document.getElementById('error');
  form.addEventListener('submit',function(e){e.preventDefault();
    var addr=document.getElementById('address').value.trim();
    var req=document.getElementById('request').value.trim();
    if(!addr){errorEl.textContent='Address is required.';return;}
    if(addr.length>100||req.length>100){errorEl.textContent='Maximum 100 characters allowed.';return;}
    localStorage.setItem('address_en',addr);
    localStorage.setItem('request_en',req);
    localStorage.setItem('order_status','delivering');
    window.location.href='rider.html';
  });
}else{
  var addrEl=document.getElementById('addr');
  var reqEl=document.getElementById('req');
  var statusEl=document.getElementById('status');
  var msgEl=document.getElementById('msg');
  var btn=document.getElementById('deliveredBtn');
  var addr=localStorage.getItem('address_en');
  var req=localStorage.getItem('request_en');
  var status=localStorage.getItem('order_status')||'delivering';
  if(!addr){addrEl.textContent='(no address)';}
  else{addrEl.textContent=addr;}
  if(!req){reqEl.textContent='(none)';}
  else{reqEl.textContent=req;}
  statusEl.textContent=status;
  btn.addEventListener('click',function(){localStorage.setItem('order_status','delivered');statusEl.textContent='delivered';msgEl.textContent='Order marked as delivered.';});
}
});