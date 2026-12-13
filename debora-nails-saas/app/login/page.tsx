'use client'

import { useState, useEffect } from 'react';
import { Mail, Lock, Loader2, ArrowRight, ShieldCheck } from 'lucide-react';
import { supabase } from '../lib/supabase';
import Link from 'next/link';

type Modo = 'login' | 'recuperar' | 'nova-senha';

const MIN_PASSWORD_LENGTH = 8;

const titulos: Record<Modo, { titulo: string; subtitulo: string; botao: string }> = {
  login: { titulo: 'Painel da Debora', subtitulo: 'Acesso restrito à administração do site.', botao: 'Entrar' },
  recuperar: { titulo: 'Recuperar senha', subtitulo: 'Enviaremos um link seguro para o seu e-mail.', botao: 'Enviar link de recuperação' },
  'nova-senha': { titulo: 'Definir nova senha', subtitulo: `Use pelo menos ${MIN_PASSWORD_LENGTH} caracteres.`, botao: 'Salvar nova senha' },
};

export default function LoginPage() {
  const [modo, setModo] = useState<Modo>('login');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [mensagem, setMensagem] = useState({ texto: '', tipo: '' });

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'PASSWORD_RECOVERY') {
        setSenha('');
        setMensagem({ texto: '', tipo: '' });
        setModo('nova-senha');
      }
    });
    return () => subscription.unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMensagem({ texto: '', tipo: '' });

    try {
      if (modo === 'login') {
        const { error } = await supabase.auth.signInWithPassword({ email, password: senha });
        if (error) throw new Error('E-mail ou senha incorretos.');
        window.location.href = '/dashboard';
        return;
      }

      if (modo === 'recuperar') {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/login`,
        });
        if (error) throw new Error('Não foi possível enviar o link agora. Tente novamente em alguns minutos.');
        setMensagem({ texto: 'Se este e-mail tiver acesso, as instruções chegam em instantes.', tipo: 'sucesso' });
        return;
      }

      if (senha.length < MIN_PASSWORD_LENGTH) throw new Error(`A senha precisa ter pelo menos ${MIN_PASSWORD_LENGTH} caracteres.`);
      const { error } = await supabase.auth.updateUser({ password: senha });
      if (error) throw new Error('Não foi possível salvar a nova senha. Peça um novo link de recuperação.');
      window.location.href = '/dashboard';
    } catch (error) {
      setMensagem({ texto: error instanceof Error ? error.message : 'Ocorreu um erro inesperado.', tipo: 'erro' });
    } finally {
      setIsLoading(false);
    }
  };

  const textos = titulos[modo];

  return (
    <div className="min-h-screen bg-[#0a0204] flex items-center justify-center relative overflow-hidden px-4 selection:bg-[#C7977D] selection:text-[#120308]">
      <div className="fixed inset-0 pointer-events-none opacity-20" style={{ backgroundImage: 'linear-gradient(rgba(199, 151, 125, 0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(199, 151, 125, 0.15) 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-[#DCAE96]/10 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-[#DCAE96]/5 rounded-full blur-[150px] pointer-events-none"></div>

      <Link href="/" className="absolute top-6 left-6 md:top-10 md:left-10 text-gray-400 hover:text-white transition-colors text-sm font-medium z-50">
        &larr; Voltar ao início
      </Link>

      <div className="w-full max-w-md bg-[#180A0D]/80 backdrop-blur-xl border border-[#DCAE96]/20 p-8 md:p-10 rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative z-10">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-[#120308] border border-[#DCAE96]/30 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <ShieldCheck size={28} className="text-[#C7977D]" />
          </div>
          <h1 className="font-serif text-3xl text-white mb-2">{textos.titulo}</h1>
          <p className="text-gray-400 text-sm font-light">{textos.subtitulo}</p>
        </div>

        {mensagem.texto && (
          <div role="status" className={`mb-6 p-4 rounded-2xl text-sm font-medium border ${mensagem.tipo === 'erro' ? 'bg-red-500/10 text-red-400 border-red-500/20' : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'}`}>
            {mensagem.texto}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {modo !== 'nova-senha' && (
            <div>
              <label htmlFor="email" className="block text-xs text-[#E8D3C8] mb-1.5 font-bold">E-mail</label>
              <div className="relative">
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C7977D]/60" aria-hidden="true" />
                <input id="email" type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} className="w-full bg-[#0a0204] border border-[#3a2522] rounded-2xl pl-12 pr-4 py-4 text-sm text-white focus:outline-none focus:border-[#F8D1BE] transition-colors" />
              </div>
            </div>
          )}

          {modo !== 'recuperar' && (
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label htmlFor="senha" className="block text-xs text-[#E8D3C8] font-bold">{modo === 'nova-senha' ? 'Nova senha' : 'Senha'}</label>
                {modo === 'login' && (
                  <button type="button" onClick={() => setModo('recuperar')} className="text-xs text-[#C7977D] hover:text-[#F8D1BE] transition-colors">Esqueceu a senha?</button>
                )}
              </div>
              <div className="relative">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C7977D]/60" aria-hidden="true" />
                <input id="senha" type="password" autoComplete={modo === 'nova-senha' ? 'new-password' : 'current-password'} minLength={modo === 'nova-senha' ? MIN_PASSWORD_LENGTH : undefined} required value={senha} onChange={e => setSenha(e.target.value)} className="w-full bg-[#0a0204] border border-[#3a2522] rounded-2xl pl-12 pr-4 py-4 text-sm text-white focus:outline-none focus:border-[#F8D1BE] transition-colors" />
              </div>
            </div>
          )}

          <button type="submit" disabled={isLoading} className="w-full bg-gradient-to-r from-[#DCAE96] to-[#C7977D] text-[#120308] py-4 rounded-full font-bold mt-4 transition-transform hover:scale-[1.02] flex items-center justify-center gap-2 disabled:opacity-70">
            {isLoading ? <Loader2 className="animate-spin" size={20} /> : <>{textos.botao} <ArrowRight size={18} aria-hidden="true" /></>}
          </button>
        </form>

        {modo === 'recuperar' && (
          <div className="mt-8 text-center border-t border-[#3a2522] pt-6">
            <button type="button" onClick={() => setModo('login')} className="text-sm text-[#F8D1BE] font-bold hover:underline">Voltar para o login</button>
          </div>
        )}
      </div>
    </div>
  );
}
