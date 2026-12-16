// firebase-envio.js — login Google e gravação no Firestore para o quiz-firebase.html
// Carregado como módulo; expõe window.QuizFirebase para o script do quiz.
import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut }
  from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js';
import { getFirestore, doc, getDoc, getDocs, setDoc, collection, serverTimestamp }
  from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js';

const firebaseConfig = {
  apiKey: "AIzaSyCVtr_c4S8YcBAWDnbJITNysA9BvzWhzpE",
  authDomain: "quiz-python-60bcb.firebaseapp.com",
  projectId: "quiz-python-60bcb",
  storageBucket: "quiz-python-60bcb.firebasestorage.app",
  messagingSenderId: "42719933277",
  appId: "1:42719933277:web:716638df7d9fd4a9972eb4"
};

const app  = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db   = getFirestore(app);

// Quem pode responder é decidido pelas regras do Firestore: contas
// @aluno.ifce.edu.br, o professor e os convidados da turma (lista ou link).
async function entrar() {
  const provedor = new GoogleAuthProvider();
  provedor.setCustomParameters({ prompt: 'select_account' });
  const { user } = await signInWithPopup(auth, provedor);
  const email = (user.email || '').toLowerCase();
  return { uid: user.uid, nome: user.displayName || '', email, doIfce: email.endsWith('@aluno.ifce.edu.br') };
}

// Link de convite: inclui o e-mail desta conta na lista de convidados da turma.
// As regras só aceitam se o código for o atual e o link estiver ativo.
async function entrarPorConvite(turma, codigo) {
  const email = (auth.currentUser.email || '').toLowerCase();
  await setDoc(doc(db, 'turmas', turma, 'convidados', email), {
    email, codigo, viaLink: true, criadoEm: serverTimestamp()
  });
}

async function carregarConfig(turma) {
  const snap = await getDoc(doc(db, 'turmas', turma));
  if (!snap.exists()) return null;
  const c = snap.data();
  return { ...c, prazo: c.prazo && c.prazo.toDate ? c.prazo.toDate() : null };
}

// Tentativas liberadas pelo professor só para este aluno (ou null).
async function carregarLiberacao(turma) {
  try {
    const snap = await getDoc(doc(db, 'turmas', turma, 'liberacoes', auth.currentUser.uid));
    if (!snap.exists()) return null;
    const l = snap.data();
    return { limite: Number(l.limite) || 0, prazo: l.prazo && l.prazo.toDate ? l.prazo.toDate() : null };
  } catch (e) {
    console.warn('Liberação:', e);
    return null;
  }
}

async function carregarAluno(turma) {
  const uid = auth.currentUser.uid;
  const snap = await getDoc(doc(db, 'turmas', turma, 'alunos', uid));
  return snap.exists() ? snap.data() : null;
}

async function salvarAluno(turma, dados) {
  const uid = auth.currentUser.uid;
  await setDoc(doc(db, 'turmas', turma, 'alunos', uid), {
    nome: dados.nome, email: dados.email, matricula: dados.matricula
  });
}

async function carregarTentativas(turma) {
  const uid = auth.currentUser.uid;
  const snap = await getDocs(collection(db, 'turmas', turma, 'alunos', uid, 'tentativas'));
  return snap.docs.map(d => d.data()).sort((a, b) => a.numero - b.numero);
}

// Grava a tentativa e só resolve depois que o servidor confirmou.
async function salvarTentativa(turma, numero, dados) {
  const ref = doc(db, 'turmas', turma, 'alunos', auth.currentUser.uid, 'tentativas', String(numero));
  const gravacao = setDoc(ref, { ...dados, numero, criadoEm: serverTimestamp() });
  const limite = new Promise((_, rejeitar) =>
    setTimeout(() => rejeitar(new Error('sem confirmação')), 10000));
  try {
    await Promise.race([gravacao, limite]);
  } catch (e) {
    // Se uma gravação anterior chegou, as regras recusam a repetição; confere se já existe.
    try {
      const snap = await getDoc(ref);
      if (snap.exists()) return;
    } catch (_) { /* sem rede: segue o erro original */ }
    throw e;
  }
}

async function sair() { await signOut(auth); }

window.QuizFirebase = {
  entrar, entrarPorConvite, carregarConfig, carregarLiberacao, carregarAluno, salvarAluno,
  carregarTentativas, salvarTentativa, sair
};
window.dispatchEvent(new Event('quizfirebase-pronto'));
