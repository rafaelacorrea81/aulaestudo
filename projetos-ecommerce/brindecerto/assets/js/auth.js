
window.AuthPage = (function(){
  const { getUsers, saveUsers, setLoggedUser, getLoggedUser, key } = window.StoreUtils;

  function initCadastro(){
    const form = document.getElementById('form-cadastro'); if(!form) return;
    form.addEventListener('submit',(e)=>{
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      const msg = document.getElementById('cadastro-msg');
      if(data.senha !== data.confirmarSenha){ msg.textContent='As senhas não coincidem.'; msg.className='error'; return; }
      const users=getUsers();
      if(users.some(u=>u.email===data.email)){ msg.textContent='E-mail já cadastrado.'; msg.className='error'; return; }
      const user={ nome:data.nome, email:data.email, telefone:data.telefone, senha:data.senha };
      users.push(user); saveUsers(users); setLoggedUser({ nome:user.nome, email:user.email, telefone:user.telefone });
      msg.textContent='Cadastro realizado!'; msg.className='success';
      setTimeout(()=>location.href='conta.html',700);
    });
  }

  function initLogin(){
    const form = document.getElementById('form-login'); if(!form) return;
    form.addEventListener('submit',(e)=>{
      e.preventDefault();
      const data=Object.fromEntries(new FormData(form).entries());
      const user=getUsers().find(u=>u.email===data.email && u.senha===data.senha);
      const msg=document.getElementById('login-msg');
      if(!user){ msg.textContent='Credenciais inválidas.'; msg.className='error'; return; }
      setLoggedUser({ nome:user.nome, email:user.email, telefone:user.telefone });
      msg.textContent='Login realizado com sucesso!'; msg.className='success';
      setTimeout(()=>location.href='conta.html',700);
    });
  }

  function requireAuth(){ if(!getLoggedUser()){ location.href='login.html'; return false;} return true; }

  function initConta(){
    if(!document.getElementById('form-conta')) return;
    if(!requireAuth()) return;
    const user=getLoggedUser();
    const form=document.getElementById('form-conta');
    form.nome.value=user.nome||''; form.email.value=user.email||''; form.telefone.value=user.telefone||'';
    form.addEventListener('submit',(e)=>{
      e.preventDefault();
      const data=Object.fromEntries(new FormData(form).entries());
      const users=getUsers().map(u=>u.email===user.email?{...u,...data}:u);
      saveUsers(users); setLoggedUser(data);
      const msg=document.getElementById('conta-msg'); msg.textContent='Dados atualizados.'; msg.className='success';
    });
  }

  return { initCadastro, initLogin, initConta, requireAuth };
})();
