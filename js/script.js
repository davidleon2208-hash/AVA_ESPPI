  // 🔥 CONFIG FIREBASE (SUBSTITUA PELOS SEUS DADOS)
  const firebaseConfig = {
    apiKey: "AIzaSyAMQWTyjhYSQPE9D0_kkZvU4Euy2dVQU38",
    authDomain: "ava-esppi.firebaseapp.com",
    projectId: "ava-esppi",
    storageBucket: "ava-esppi.firebasestorage.app",
    messagingSenderId: "444071984651",
    appId: "1:444071984651:web:8c88971cf1d9fd0f64910e",
    measurementId: "G-649E9Y1LGL"
  };

    firebase.initializeApp(firebaseConfig);
    const auth = firebase.auth();
    const db = firebase.firestore();
    const app = initializeApp(firebaseConfig);
    const analytics = getAnalytics(app);

    const lessons = [
      { title:"Introdução", content:"<h2>Bem-vindo!</h2>" },
      { title:"Tags", content:"<p>Tags estruturam o HTML</p>" },
      { title:"Links", content:"<p>Use &lt;a&gt;</p>" }
    ];

    let current = 0;

    function renderList(){
      const list = document.getElementById("lessonList");
      list.innerHTML = "";

      lessons.forEach((l, i)=>{
        const div = document.createElement("div");
        div.className = "lesson" + (i===current?" active":"");
        div.innerText = l.title;
        div.onclick = ()=>loadLesson(i);
        list.appendChild(div);
      });
    }

    function loadLesson(i){
      current = i;
      document.getElementById("title").innerText = lessons[i].title;
      document.getElementById("content").innerHTML = lessons[i].content;
      updateProgress();
      renderList();
      saveProgress();
    }

    function nextLesson(){ if(current < lessons.length-1) loadLesson(current+1); }
    function prevLesson(){ if(current > 0) loadLesson(current-1); }

    function updateProgress(){
      const percent = ((current+1)/lessons.length)*100;
      document.getElementById("progressBar").style.width = percent+"%";
    }

    // 🔐 LOGIN
    function register(){
      auth.createUserWithEmailAndPassword(email.value, password.value)
        .then(()=>alert("Conta criada"))
        .catch(e=>alert(e.message));
    }

    function login(){
      auth.signInWithEmailAndPassword(email.value, password.value)
        .catch(e=>alert(e.message));
    }

    // 👤 SESSÃO
    auth.onAuthStateChanged(user=>{
      if(user){
        document.getElementById("auth").style.display="none";
        loadUserProgress(user);
      }
    });

    function saveProgress(){
      const user = auth.currentUser;
      if(user){
        db.collection("progress").doc(user.uid).set({ lesson: current });
      }
    }

    function loadUserProgress(user){
      db.collection("progress").doc(user.uid).get()
        .then(doc=>{
          if(doc.exists){ loadLesson(doc.data().lesson); }
          else{ loadLesson(0); }
        });
    }

    renderList();