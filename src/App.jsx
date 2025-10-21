import React, {useState, useEffect } from 'react';
import {
    Home, FileText, Clock, Search, BookOpen, Settings, Plus, X, Upload, Download,
    Check, AlertCircle, Edit, Eye, Calendar, User, MessageSquare,
    ChevronDown, ChevronRight, ChevronLeft, Trash2, Send, FileCheck, Brain, Briefcase, Save,
} from 'lucide-react';

// Sistema de Gerenciamento de Aproveitamento Acadêmico - BES/UFRN
const App = () => {
    const [sidebarExpandida, setSidebarExpandida] = useState(true);
    const [perfil, setPerfil] = useState('aluno');
    const [usuario, setUsuario] = useState({nome: 'Usuário do Sistema', matricula: '2023001'});
    const [paginaAtual, setPaginaAtual] = useState('inicio');
    const [solicitacoes, setSolicitacoes] = useState([
        {
            id: 1,
            aluno: "Usuário do Sistema",
            matricula: "2023001",
            tipo: "equivalencia",
            materiaOrigem: {
                codigo: "TI203",
                nome: "Banco de Dados Relacionais",
                cargaHoraria: 60,
                instituicao: "UFRN"
            },
            materiaDestino: {
                codigo: "COMP203",
                nome: "Banco de Dados",
                cargaHoraria: 60
            },
            dataEnvio: "2023-05-10 15:40",
            status: "pendente",
            documentos: [
                {nome: "Historico.pdf", tipo: "historico", url: "#", tamanho: 2048000},
                {nome: "Ementa.pdf", tipo: "ementa", url: "#", tamanho: 1024000}
            ],
            comentarios: []
        },
        {
            id: 2,
            aluno: "João Santos",
            matricula: "2023002",
            tipo: "horas_complementares",
            atividade: "Iniciação Científica",
            cargaHoraria: 80,
            periodo: "2022.1 - 2022.2",
            dataEnvio: "2023-05-11 10:30",
            status: "revisao",
            documentos: [
                {nome: "Certificado_IC.pdf", tipo: "certificado", url: "#", tamanho: 512000}
            ],
            comentarios: [
                {
                    autor: "Secretaria",
                    data: "2023-05-12 09:00",
                    texto: "Favor anexar declaração do orientador com período completo."
                }
            ]
        },
        {
            id: 3,
            aluno: "Pedro Lima",
            matricula: "2023003",
            tipo: "estagio",
            empresa: "Tech Solutions LTDA",
            periodo: "01/03/2023 - 30/06/2023",
            cargaHoraria: 400,
            dataEnvio: "2023-05-12 14:20",
            status: "aprovado",
            documentos: [
                {nome: "Termo_Estagio.pdf", tipo: "termo", url: "#", tamanho: 3072000},
                {nome: "Relatorio_Final.pdf", tipo: "relatorio", url: "#", tamanho: 4096000}
            ],
            comentarios: [
                {
                    autor: "Coordenação",
                    data: "2023-05-13 11:00",
                    texto: "Documentação completa. Aprovado conforme regulamento."
                }
            ]
        },
        {
            id: 4,
            aluno: "Ana Costa",
            matricula: "2023004",
            tipo: "equivalencia",
            materiaOrigem: {
                codigo: "MAT101",
                nome: "Cálculo I",
                cargaHoraria: 90,
                instituicao: "UFPB"
            },
            materiaDestino: {
                codigo: "CALC101",
                nome: "Cálculo Diferencial e Integral I",
                cargaHoraria: 90
            },
            dataEnvio: "2023-05-13 16:15",
            status: "pendente",
            documentos: [
                {nome: "Historico_UFPB.pdf", tipo: "historico", url: "#", tamanho: 1536000}
            ],
            comentarios: []
        },
        {
            id: 5,
            aluno: "Carlos Oliveira",
            matricula: "2023005",
            tipo: "horas_complementares",
            atividade: "Participação em Congresso",
            cargaHoraria: 40,
            periodo: "2023.1",
            dataEnvio: "2023-05-14 09:45",
            status: "rejeitado",
            documentos: [
                {nome: "Certificado_Congresso.jpg", tipo: "certificado", url: "#", tamanho: 2560000}
            ],
            comentarios: [
                {
                    autor: "Secretaria",
                    data: "2023-05-15 10:30",
                    texto: "Evento não relacionado à área de Computação. Não atende aos requisitos."
                }
            ]
        }
    ]);

    const [regrasEquivalencia, setRegrasEquivalencia] = useState([
        {
            origem: {
                codigo: "TI203",
                nome: "Banco de Dados Relacionais",
                cargaHoraria: 60,
                instituicao: "UFRN"
            },
            destino: {
                codigo: "COMP203",
                nome: "Banco de Dados",
                cargaHoraria: 60
            },
            percentualSimilaridade: 92,
            justificativa: "Conteúdo programático equivalente com ênfase em modelagem relacional e SQL.",
            fonte: "manual",
            dataAprovacao: "2023-06-11",
            aprovador: "Prof. Dr. João Coordenador"
        },
        {
            origem: {
                codigo: "ALG101",
                nome: "Algoritmos e Programação",
                cargaHoraria: 90,
                instituicao: "UFPB"
            },
            destino: {
                codigo: "PROG101",
                nome: "Introdução à Programação",
                cargaHoraria: 90
            },
            percentualSimilaridade: 88,
            justificativa: "Disciplinas com ementa similar, ambas abordam lógica de programação e estruturas básicas.",
            fonte: "ia",
            dataAprovacao: "2023-06-10",
            aprovador: "Prof. Dr. João Coordenador"
        }
    ]);

    const [sugestoesIA, setSugestoesIA] = useState([]);
    const [disciplinas] = useState([
        {codigo: "COMP203", nome: "Banco de Dados", cargaHoraria: 60, periodo: 3},
        {codigo: "PROG101", nome: "Introdução à Programação", cargaHoraria: 90, periodo: 1},
        {codigo: "CALC101", nome: "Cálculo Diferencial e Integral I", cargaHoraria: 90, periodo: 1},
        {codigo: "ENG301", nome: "Engenharia de Software I", cargaHoraria: 60, periodo: 3},
        {codigo: "WEB201", nome: "Desenvolvimento Web", cargaHoraria: 60, periodo: 2}
    ]);

    const [notificacoes, setNotificacoes] = useState([]);
    const [paginacoes, setPaginacoes] = useState({
        solicitacoes: 1,
        fila: 1,
        analise: 1,
        disciplinas: 1,
        equivalencias: 1
    });

    // Função para adicionar notificação
    const addNotificacao = (tipo, mensagem) => {
        const id = Date.now();
        setNotificacoes(prev => [...prev, {id, tipo, mensagem}]);
    };

    // Função para remover notificação
    const removeNotificacao = (id) => {
        setNotificacoes(prev => prev.filter(n => n.id !== id));
    };

    // Função para mascarar matrícula
    const mascararMatricula = (matricula) => {
        if (matricula.length < 4) return matricula;
        return matricula.slice(0, 2) + '****' + matricula.slice(-2);
    };

    const Paginacao = ({totalItens, itensPorPagina, paginaAtual, onChangePagina}) => {
        const totalPaginas = Math.ceil(totalItens / itensPorPagina);

        if (totalPaginas <= 1) return null;

        return (
            <div className="flex items-center justify-center gap-2 mt-4">
                <button
                    onClick={() => onChangePagina(Math.max(1, paginaAtual - 1))}
                    disabled={paginaAtual === 1}
                    className="px-3 py-1 border rounded disabled:opacity-50"
                >
                    Anterior
                </button>

                {[...Array(totalPaginas)].map((_, i) => (
                    <button
                        key={i}
                        onClick={() => onChangePagina(i + 1)}
                        className={`px-3 py-1 border rounded ${
                            paginaAtual === i + 1 ? 'bg-blue-600 text-white' : ''
                        }`}
                    >
                        {i + 1}
                    </button>
                ))}

                <button
                    onClick={() => onChangePagina(Math.min(totalPaginas, paginaAtual + 1))}
                    disabled={paginaAtual === totalPaginas}
                    className="px-3 py-1 border rounded disabled:opacity-50"
                >
                    Próxima
                </button>
            </div>
        );
    };

    // Adicionar na página de Minhas Solicitações para alunos
    const WidgetHorasComplementares = () => {
        // Calcular horas aprovadas
        const horasAprovadas = solicitacoes
            .filter(s =>
                s.matricula === usuario.matricula &&
                s.tipo === 'horas_complementares' &&
                s.status === 'aprovado'
            )
            .reduce((total, s) => total + parseInt(s.cargaHoraria || 0), 0);

        const horasPrimeiroCiclo = Math.min(horasAprovadas, 140);
        const horasSegundoCiclo = Math.max(0, horasAprovadas - 140);
        const faltamSegundoCiclo = Math.max(0, 50 - horasSegundoCiclo);
        const faltamTotal = Math.max(0, 190 - horasAprovadas);

        return (
            <div className="bg-white rounded-lg shadow p-6 mb-6">
                <h3 className="text-lg font-semibold mb-4">Resumo de Horas Complementares</h3>

                <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="text-center">
                        <p className="text-3xl font-bold text-purple-600">{horasAprovadas}h</p>
                        <p className="text-sm text-gray-600">Total Aprovadas</p>
                    </div>
                    <div className="text-center">
                        <p className="text-3xl font-bold text-orange-600">{faltamTotal}h</p>
                        <p className="text-sm text-gray-600">Faltam para 190h</p>
                    </div>
                </div>

                <div className="space-y-3">
                    <div>
                        <div className="flex justify-between text-sm mb-1">
                            <span>IMD0001 (máx. 140h do BTI)</span>
                            <span>{horasPrimeiroCiclo}/140h</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                                className="bg-purple-600 h-2 rounded-full"
                                style={{width: `${(horasPrimeiroCiclo / 140) * 100}%`}}
                            />
                        </div>
                    </div>

                    <div>
                        <div className="flex justify-between text-sm mb-1">
                            <span>DIM0619 (mín. 50h após BES)</span>
                            <span>{horasSegundoCiclo}/50h</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                                className="bg-green-600 h-2 rounded-full"
                                style={{width: `${Math.min((horasSegundoCiclo / 50) * 100, 100)}%`}}
                            />
                        </div>
                    </div>
                </div>

                {faltamSegundoCiclo > 0 && (
                    <div className="mt-4 p-3 bg-yellow-50 rounded text-sm">
                        <p className="text-yellow-800">
                            <AlertCircle className="inline mr-1" size={14}/>
                            Você precisa de mais {faltamSegundoCiclo}h de atividades realizadas após ingresso no BES.
                        </p>
                    </div>
                )}
            </div>
        );
    };

    const Sidebar = () => {
        const [mostrarSeletorPerfil, setMostrarSeletorPerfil] = useState(false);

        // Fechar dropdown ao clicar fora
        useEffect(() => {
            const handleClickFora = (event) => {
                if (mostrarSeletorPerfil && !event.target.closest('.perfil-selector')) {
                    setMostrarSeletorPerfil(false);
                }
            };

            document.addEventListener('mousedown', handleClickFora);
            return () => document.removeEventListener('mousedown', handleClickFora);
        }, [mostrarSeletorPerfil]);

        const menuItems = [
            {id: 'inicio', label: 'Início', icon: Home, todos: true},
            {
                id: 'minhas-solicitacoes',
                label: perfil === 'aluno' ? 'Minhas Solicitações' : 'Todas as Solicitações',
                icon: FileText,
                todos: true
            },
            {id: 'fila-espera', label: 'Fila de Espera', icon: Clock, apenas: ['aluno']},
            {id: 'analise', label: 'Analisar Solicitações', icon: Search, apenas: ['secretario', 'coordenador']},
            {id: 'disciplinas', label: 'Disciplinas', icon: BookOpen, todos: true},
            {id: 'equivalencias', label: 'Definir Equivalências', icon: FileCheck, apenas: ['coordenador']},
            {id: 'regulamentos', label: 'Regulamentos', icon: AlertCircle, todos: true},
            {id: 'configuracoes', label: 'Configurações', icon: Settings, todos: true}
        ];

        const itemsVisiveis = menuItems.filter(item =>
            item.todos || (item.apenas && item.apenas.includes(perfil))
        );

        return (
            <div
                className={`${sidebarExpandida ? 'w-64' : 'w-16'} bg-gray-900 text-white h-screen fixed left-0 top-0 ${mostrarSeletorPerfil && !sidebarExpandida ? 'overflow-visible z-50' : 'overflow-y-auto z-30'} transition-all duration-300`}>
                <div className="p-4 border-b border-gray-700">
                    <div className="flex items-center justify-between">
                        <div className={`${sidebarExpandida ? 'block' : 'hidden'}`}>
                            <h1 className="text-xl font-bold">Nexus - SAA</h1>
                            <p className="text-sm text-gray-400 mt-1">Aproveitamento Acadêmico</p>
                        </div>
                        <button
                            onClick={() => setSidebarExpandida(!sidebarExpandida)}
                            className="text-gray-400 hover:text-white transition-colors"
                            title={sidebarExpandida ? 'Recolher menu' : 'Expandir menu'}
                        >
                            {sidebarExpandida ? <ChevronLeft size={20}/> : <ChevronRight size={20}/>}
                        </button>
                    </div>
                </div>

                <div className="p-4">
                    <div
                        className={`bg-gray-800 rounded-lg ${sidebarExpandida ? 'p-3' : 'p-2'} mb-4 relative perfil-selector`}>
                        <div
                            className="cursor-pointer"
                            onClick={() => setMostrarSeletorPerfil(!mostrarSeletorPerfil)}
                            title={!sidebarExpandida ? `Perfil: ${perfil}` : ''}
                        >
                            {sidebarExpandida ? (
                                <>
                                    <div className="flex items-center justify-between">
                                        <p className="text-xs text-gray-400">Perfil Atual</p>
                                        <ChevronDown
                                            size={16}
                                            className={`text-gray-400 transition-transform ${mostrarSeletorPerfil ? 'rotate-180' : ''}`}
                                        />
                                    </div>
                                    <p className="font-semibold capitalize flex items-center gap-2">
                                        {perfil === 'aluno' && <User size={16}/>}
                                        {perfil === 'secretario' && <FileText size={16}/>}
                                        {perfil === 'coordenador' && <Settings size={16}/>}
                                        {perfil}
                                    </p>
                                    <p className="text-xs text-gray-400 mt-1">{usuario.nome}</p>
                                </>
                            ) : (
                                <div className="flex justify-center">
                                    {perfil === 'aluno' && <User size={20}/>}
                                    {perfil === 'secretario' && <FileText size={20}/>}
                                    {perfil === 'coordenador' && <Settings size={20}/>}
                                </div>
                            )}
                        </div>

                        {/* Dropdown de seleção de perfil */}
                        {mostrarSeletorPerfil && (
                            <div
                                className={`absolute top-full mt-2 bg-gray-800 rounded-lg shadow-xl border border-gray-700 z-50 ${
                                    sidebarExpandida
                                        ? 'left-0 right-0'
                                        : 'left-0 w-64'
                                }`}
                            >
                                <button
                                    onClick={() => {
                                        setPerfil('aluno');
                                        setMostrarSeletorPerfil(false);
                                        setPaginaAtual('inicio');
                                        addNotificacao('info', 'Perfil alterado para Aluno');
                                    }}
                                    className={`w-full text-left px-3 py-2 hover:bg-gray-700 rounded-t-lg flex items-center gap-2 ${
                                        perfil === 'aluno' ? 'bg-gray-700' : ''
                                    }`}
                                >
                                    <User size={16}/>
                                    <div>
                                        <p className="font-medium">Aluno</p>
                                        <p className="text-xs text-gray-400">Acesso às solicitações próprias</p>
                                    </div>
                                </button>

                                <button
                                    onClick={() => {
                                        setPerfil('secretario');
                                        setMostrarSeletorPerfil(false);
                                        setPaginaAtual('inicio');
                                        addNotificacao('info', 'Perfil alterado para Secretário');
                                    }}
                                    className={`w-full text-left px-3 py-2 hover:bg-gray-700 flex items-center gap-2 ${
                                        perfil === 'secretario' ? 'bg-gray-700' : ''
                                    }`}
                                >
                                    <FileText size={16}/>
                                    <div>
                                        <p className="font-medium">Secretário</p>
                                        <p className="text-xs text-gray-400">Análise de solicitações</p>
                                    </div>
                                </button>

                                <button
                                    onClick={() => {
                                        setPerfil('coordenador');
                                        setMostrarSeletorPerfil(false);
                                        setPaginaAtual('inicio');
                                        addNotificacao('info', 'Perfil alterado para Coordenador');
                                    }}
                                    className={`w-full text-left px-3 py-2 hover:bg-gray-700 rounded-b-lg flex items-center gap-2 ${
                                        perfil === 'coordenador' ? 'bg-gray-700' : ''
                                    }`}
                                >
                                    <Settings size={16}/>
                                    <div>
                                        <p className="font-medium">Coordenador</p>
                                        <p className="text-xs text-gray-400">Acesso completo ao sistema</p>
                                    </div>
                                </button>
                            </div>
                        )}
                    </div>

                    <nav>
                        {itemsVisiveis.map(item => (
                            <div key={item.id} className="relative group">
                                <button
                                    onClick={() => setPaginaAtual(item.id)}
                                    className={`w-full flex items-center ${sidebarExpandida ? 'gap-3 px-3' : 'justify-center px-2'} py-2 rounded-lg mb-1 transition-colors ${
                                        paginaAtual === item.id
                                            ? 'bg-blue-600 text-white'
                                            : 'hover:bg-gray-800 text-gray-300'
                                    }`}
                                    title={!sidebarExpandida ? item.label : ''}
                                >
                                    <item.icon size={20}/>
                                    {sidebarExpandida && <span>{item.label}</span>}
                                </button>

                                {/* Tooltip para modo compacto */}
                                {!sidebarExpandida && (
                                    <div
                                        className="absolute left-full ml-2 top-1/2 -translate-y-1/2 bg-gray-800 text-white px-2 py-1 rounded text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity shadow-lg border border-gray-700 z-20">
                                        {item.label}
                                    </div>
                                )}
                            </div>
                        ))}
                    </nav>
                </div>
            </div>
        );
    };

    const FileUpload = ({onFileSelect, acceptedTypes = ".pdf,.jpg,.jpeg,.png", maxSize = 10485760}) => {
        const [error, setError] = useState('');
        const [uploading, setUploading] = useState(false);

        const handleFileChange = async (e) => {
            const file = e.target.files[0];
            if (!file) return;

            // Validação de tipo de arquivo
            const validTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
            if (!validTypes.includes(file.type)) {
                setError('Tipo de arquivo não permitido. Use PDF, JPG ou PNG.');
                return;
            }

            // Validação de tamanho (10MB)
            if (file.size > maxSize) {
                setError(`Arquivo muito grande. Máximo ${maxSize / 1048576}MB.`);
                return;
            }

            setError('');
            setUploading(true);

            // Simular upload com delay
            setTimeout(() => {
                const fileData = {
                    nome: file.name,
                    tipo: file.type.includes('pdf') ? 'documento' : 'imagem',
                    url: URL.createObjectURL(file),
                    tamanho: file.size
                };
                onFileSelect(fileData);
                setUploading(false);
            }, 1000);
        };

        return (
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                <input
                    type="file"
                    accept={acceptedTypes}
                    onChange={handleFileChange}
                    className="hidden"
                    id="file-upload"
                    disabled={uploading}
                />
                <label
                    htmlFor="file-upload"
                    className="flex flex-col items-center cursor-pointer"
                >
                    <Upload size={32} className="text-gray-400 mb-2"/>
                    <span className="text-sm text-gray-600">
            {uploading ? 'Enviando...' : 'Clique para selecionar arquivo'}
          </span>
                    <span className="text-xs text-gray-500 mt-1">
            PDF, JPG ou PNG até 10MB
          </span>
                </label>
                {error && (
                    <div className="mt-2 p-2 bg-red-100 text-red-700 rounded text-sm">
                        {error}
                    </div>
                )}
            </div>
        );
    };

    // Nova página de regras acessível a todos os perfis
    const PaginaRegulamentos = () => {
        const [secaoAtiva, setSecaoAtiva] = useState('disciplinas');

        return (
            <div>
                <h2 className="text-2xl font-bold mb-6">Regulamentos e Regras de Aproveitamento</h2>

                {/* Navegação entre seções */}
                <div className="flex gap-4 mb-6 border-b">
                    <button
                        onClick={() => setSecaoAtiva('disciplinas')}
                        className={`pb-2 px-4 ${secaoAtiva === 'disciplinas' ? 'border-b-2 border-blue-600 text-blue-600' : ''}`}
                    >
                        Disciplinas
                    </button>
                    <button
                        onClick={() => setSecaoAtiva('horas')}
                        className={`pb-2 px-4 ${secaoAtiva === 'horas' ? 'border-b-2 border-blue-600 text-blue-600' : ''}`}
                    >
                        Horas Complementares
                    </button>
                    <button
                        onClick={() => setSecaoAtiva('estagio')}
                        className={`pb-2 px-4 ${secaoAtiva === 'estagio' ? 'border-b-2 border-blue-600 text-blue-600' : ''}`}
                    >
                        Estágio Obrigatório
                    </button>
                </div>

                {/* Conteúdo das seções */}
                {secaoAtiva === 'disciplinas' && (
                    <div className="space-y-6">
                        <div className="bg-white rounded-lg shadow p-6">
                            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                <BookOpen className="text-blue-600"/>
                                Aproveitamento de Disciplinas
                            </h3>

                            <div className="space-y-4">
                                <div>
                                    <h4 className="font-medium text-gray-700 mb-2">Critério de Conteúdo</h4>
                                    <div className="bg-blue-50 p-4 rounded">
                                        <p className="text-sm">
                                            Para o curso de Engenharia de Software (BES), a ementa deve cobrir o
                                            conteúdo da disciplina de destino em no mínimo <strong>90%</strong>.
                                        </p>
                                    </div>
                                </div>

                                <div>
                                    <h4 className="font-medium text-gray-700 mb-2">Limite Temporal</h4>
                                    <div className="bg-yellow-50 p-4 rounded">
                                        <p className="text-sm">
                                            Só podem ser aproveitadas disciplinas cursadas nos <strong>últimos 15
                                            anos</strong> anteriores ao ingresso no BES.
                                        </p>
                                    </div>
                                </div>

                                <div>
                                    <h4 className="font-medium text-gray-700 mb-2">Origem dos Estudos</h4>
                                    <ul className="list-disc ml-5 text-sm space-y-1">
                                        <li>Cursos de educação profissional técnica de nível médio</li>
                                        <li>Cursos de graduação</li>
                                        <li>Cursos de pós-graduação stricto sensu</li>
                                        <li>Instituições nacionais ou estrangeiras</li>
                                    </ul>
                                </div>

                                <div>
                                    <h4 className="font-medium text-gray-700 mb-2">Documentação Obrigatória</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        <div className="border rounded p-3">
                                            <p className="font-medium text-sm mb-1">Para cursos no Brasil:</p>
                                            <ul className="text-xs space-y-1 text-gray-600">
                                                <li>• Histórico escolar original</li>
                                                <li>• Programa/ementa das disciplinas</li>
                                                <li>• Comprovante de autorização MEC</li>
                                            </ul>
                                        </div>
                                        <div className="border rounded p-3">
                                            <p className="font-medium text-sm mb-1">Para cursos no exterior:</p>
                                            <ul className="text-xs space-y-1 text-gray-600">
                                                <li>• Histórico escolar original</li>
                                                <li>• Programa/ementa das disciplinas</li>
                                                <li>• Documento de regularidade da instituição</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <h4 className="font-medium text-gray-700 mb-2">Restrições</h4>
                                    <div className="bg-red-50 p-4 rounded">
                                        <ul className="text-sm space-y-1">
                                            <li>❌ Não é permitido aproveitar TCC (Trabalho de Conclusão de Curso)</li>
                                            <li>❌ Não é permitido aproveitar sub-blocos de disciplinas</li>
                                            <li>❌ Não é permitido aproveitar atividades acadêmicas (exceto coletivas)
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {secaoAtiva === 'horas' && (
                    <div className="space-y-6">
                        <div className="bg-white rounded-lg shadow p-6">
                            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                <Clock className="text-purple-600"/>
                                Horas Complementares
                            </h3>

                            <div className="space-y-4">
                                <div>
                                    <h4 className="font-medium text-gray-700 mb-2">Carga Horária Total</h4>
                                    <div className="bg-purple-50 p-4 rounded">
                                        <p className="text-lg font-bold mb-2">190 horas obrigatórias</p>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="bg-white p-3 rounded">
                                                <p className="font-medium">IMD0001</p>
                                                <p className="text-2xl font-bold text-purple-600">140h</p>
                                                <p className="text-xs text-gray-600">Podem vir do BTI (1º ciclo)</p>
                                            </div>
                                            <div className="bg-white p-3 rounded">
                                                <p className="font-medium">DIM0619</p>
                                                <p className="text-2xl font-bold text-purple-600">50h</p>
                                                <p className="text-xs text-gray-600">Obrigatórias após ingresso no
                                                    BES</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <h4 className="font-medium text-gray-700 mb-2">Limites por Categoria</h4>
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-sm">
                                            <thead className="bg-gray-50">
                                            <tr>
                                                <th className="text-left p-3">Atividade</th>
                                                <th className="text-center p-3">Carga/Unidade</th>
                                                <th className="text-center p-3">Máximo</th>
                                                <th className="text-center p-3">Duração Mínima</th>
                                            </tr>
                                            </thead>
                                            <tbody className="divide-y">
                                            <tr>
                                                <td className="p-3">Iniciação Científica</td>
                                                <td className="text-center p-3">10h/mês ou 40h/sem</td>
                                                <td className="text-center p-3 font-bold">80h</td>
                                                <td className="text-center p-3">1 mês</td>
                                            </tr>
                                            <tr>
                                                <td className="p-3">Monitoria/Tutoria</td>
                                                <td className="text-center p-3">10h/mês ou 40h/sem</td>
                                                <td className="text-center p-3 font-bold">80h</td>
                                                <td className="text-center p-3">1 mês</td>
                                            </tr>
                                            <tr>
                                                <td className="p-3">Projeto de Extensão</td>
                                                <td className="text-center p-3">10h/mês ou 40h/sem</td>
                                                <td className="text-center p-3 font-bold">80h</td>
                                                <td className="text-center p-3">1 mês</td>
                                            </tr>
                                            <tr>
                                                <td className="p-3">Estágio Não Obrigatório</td>
                                                <td className="text-center p-3">40h/semestre</td>
                                                <td className="text-center p-3 font-bold">80h</td>
                                                <td className="text-center p-3">1 mês</td>
                                            </tr>
                                            <tr>
                                                <td className="p-3">Participação em Congresso (ouvinte)</td>
                                                <td className="text-center p-3">2h ou conforme certificado</td>
                                                <td className="text-center p-3 font-bold">10h</td>
                                                <td className="text-center p-3">-</td>
                                            </tr>
                                            <tr>
                                                <td className="p-3">Publicação de Artigo</td>
                                                <td className="text-center p-3">20-80h por artigo</td>
                                                <td className="text-center p-3 font-bold">80h</td>
                                                <td className="text-center p-3">-</td>
                                            </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>

                                <div>
                                    <h4 className="font-medium text-gray-700 mb-2">Processo de Validação</h4>
                                    <ol className="list-decimal ml-5 text-sm space-y-2">
                                        <li>Submeter documentação comprobatória via SIGAA</li>
                                        <li>Secretaria valida a documentação</li>
                                        <li>Horas são contabilizadas no componente correspondente</li>
                                        <li>Acompanhe seu progresso no sistema</li>
                                    </ol>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {secaoAtiva === 'estagio' && (
                    <div className="space-y-6">
                        <div className="bg-white rounded-lg shadow p-6">
                            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                <Briefcase className="text-green-600"/>
                                Estágio Obrigatório
                            </h3>

                            <div className="space-y-4">
                                <div>
                                    <h4 className="font-medium text-gray-700 mb-2">Requisitos Básicos</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                        <div className="bg-green-50 p-4 rounded text-center">
                                            <p className="text-3xl font-bold text-green-600">200h</p>
                                            <p className="text-sm">Carga mínima</p>
                                        </div>
                                        <div className="bg-orange-50 p-4 rounded text-center">
                                            <p className="text-3xl font-bold text-orange-600">6h</p>
                                            <p className="text-sm">Máximo por dia</p>
                                        </div>
                                        <div className="bg-blue-50 p-4 rounded text-center">
                                            <p className="text-3xl font-bold text-blue-600">30h</p>
                                            <p className="text-sm">Máximo por semana</p>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <h4 className="font-medium text-gray-700 mb-2">Momento de Realização</h4>
                                    <div className="bg-yellow-50 p-4 rounded">
                                        <p className="text-sm">
                                            <AlertCircle className="inline mr-2 text-yellow-600" size={16}/>
                                            O estágio obrigatório só pode ser realizado <strong>após o ingresso no BES
                                            (2º ciclo)</strong>.
                                            Nenhuma atividade anterior será contabilizada.
                                        </p>
                                    </div>
                                </div>

                                <div>
                                    <h4 className="font-medium text-gray-700 mb-2">Dispensa por Experiência
                                        Profissional</h4>
                                    <div className="border rounded p-4">
                                        <p className="text-sm font-medium mb-2">É possível solicitar dispensa se
                                            você:</p>
                                        <ul className="text-sm space-y-1 ml-5 list-disc">
                                            <li>Está trabalhando em atividades compatíveis com Engenharia de Software
                                            </li>
                                            <li>Tem vínculo empregatício formal na área</li>
                                            <li>Pode comprovar as atividades desenvolvidas</li>
                                        </ul>

                                        <p className="text-sm font-medium mt-3 mb-2">Documentos necessários para
                                            dispensa:</p>
                                        <ul className="text-sm space-y-1 ml-5 list-disc text-gray-600">
                                            <li>Contrato de trabalho ou termo similar</li>
                                            <li>Plano detalhado de atividades</li>
                                            <li>Relatório validado pela empresa</li>
                                            <li>Orientação de docente da UFRN durante o período</li>
                                        </ul>
                                    </div>
                                </div>

                                <div>
                                    <h4 className="font-medium text-gray-700 mb-2">Importante</h4>
                                    <div className="bg-red-50 p-4 rounded">
                                        <p className="text-sm">
                                            <X className="inline mr-2 text-red-600" size={16}/>
                                            Estágios não obrigatórios (extracurriculares) contam apenas como horas
                                            complementares,
                                            <strong> nunca como estágio obrigatório</strong>.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        );
    };

    const PaginaInicio = () => {
        const estatisticas = {
            total: perfil === 'aluno'
                ? solicitacoes.filter(s => s.matricula === usuario.matricula).length
                : solicitacoes.length,
            pendentes: solicitacoes.filter(s =>
                s.status === 'pendente' &&
                (perfil === 'aluno' ? s.matricula === usuario.matricula : true)
            ).length,
            aprovadas: solicitacoes.filter(s =>
                s.status === 'aprovado' &&
                (perfil === 'aluno' ? s.matricula === usuario.matricula : true)
            ).length,
            revisao: solicitacoes.filter(s =>
                s.status === 'revisao' &&
                (perfil === 'aluno' ? s.matricula === usuario.matricula : true)
            ).length
        };

        return (
            <div>
                <h2 className="text-2xl font-bold mb-6">Painel de Controle</h2>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-500 text-sm">Total de Solicitações</p>
                                <p className="text-2xl font-bold">{estatisticas.total}</p>
                            </div>
                            <FileText className="text-blue-500" size={32}/>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-500 text-sm">Pendentes</p>
                                <p className="text-2xl font-bold text-yellow-600">{estatisticas.pendentes}</p>
                            </div>
                            <Clock className="text-yellow-500" size={32}/>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-500 text-sm">Aprovadas</p>
                                <p className="text-2xl font-bold text-green-600">{estatisticas.aprovadas}</p>
                            </div>
                            <Check className="text-green-500" size={32}/>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-500 text-sm">Em Revisão</p>
                                <p className="text-2xl font-bold text-orange-600">{estatisticas.revisao}</p>
                            </div>
                            <Edit className="text-orange-500" size={32}/>
                        </div>
                    </div>
                </div>

                {/* Avisos e Notificações */}
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
                    <div className="flex">
                        <AlertCircle className="text-yellow-400 mr-3"/>
                        <div>
                            <p className="font-semibold text-yellow-800">Atenção</p>
                            <p className="text-yellow-700 text-sm">
                                {perfil === 'aluno'
                                    ? 'Você tem solicitações aguardando análise. Acompanhe o status regularmente.'
                                    : `Existem ${estatisticas.pendentes} solicitações aguardando análise.`}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Ações Rápidas */}
                <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-lg font-semibold mb-4">Ações Rápidas</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {perfil === 'aluno' && (
                            <button
                                onClick={() => setPaginaAtual('minhas-solicitacoes')}
                                className="p-4 border rounded-lg hover:bg-gray-50 text-left"
                            >
                                <Plus className="text-blue-500 mb-2"/>
                                <p className="font-semibold">Nova Solicitação</p>
                                <p className="text-sm text-gray-600">Criar nova solicitação de aproveitamento</p>
                            </button>
                        )}

                        <button
                            onClick={() => setPaginaAtual(perfil === 'aluno' ? 'fila-espera' : 'analise')}
                            className="p-4 border rounded-lg hover:bg-gray-50 text-left"
                        >
                            <Search className="text-green-500 mb-2"/>
                            <p className="font-semibold">
                                {perfil === 'aluno' ? 'Ver Fila' : 'Analisar Solicitações'}
                            </p>
                            <p className="text-sm text-gray-600">
                                {perfil === 'aluno'
                                    ? 'Acompanhar posição na fila'
                                    : 'Revisar solicitações pendentes'}
                            </p>
                        </button>

                        <button
                            onClick={() => setPaginaAtual('disciplinas')}
                            className="p-4 border rounded-lg hover:bg-gray-50 text-left"
                        >
                            <BookOpen className="text-purple-500 mb-2"/>
                            <p className="font-semibold">Disciplinas</p>
                            <p className="text-sm text-gray-600">Consultar grade curricular</p>
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    // Modal de Nova Solicitação
// Atualizar o ModalNovaSolicitacao com validações e campos adicionais
    const ModalNovaSolicitacao = ({onClose, onSave}) => {
        const [tipo, setTipo] = useState('equivalencia');
        const [formData, setFormData] = useState({
            tipo: 'equivalencia',
            materiaOrigem: {
                codigo: '',
                nome: '',
                cargaHoraria: '',
                instituicao: '',
                tipoInstituicao: '', // novo campo
                dataConclusao: '', // novo campo
                paisOrigem: 'Brasil' // novo campo
            },
            materiaDestino: {codigo: '', nome: '', cargaHoraria: ''},
            atividade: '',
            empresa: '',
            periodo: '',
            periodoInicio: '', // novo campo
            periodoFim: '', // novo campo
            cargaHoraria: '',
            cargaHorariaDiaria: '', // novo campo para estágio
            cargaHorariaSemanal: '', // novo campo para estágio
            tipoSolicitacao: 'aproveitamento', // novo campo para estágio (aproveitamento ou dispensa)
            documentos: [],
            documentosObrigatorios: [] // novo campo
        });
        const [errors, setErrors] = useState({});

        // Validação de data (máximo 15 anos)
        const validarDataLimite = (data) => {
            const dataLimite = new Date();
            dataLimite.setFullYear(dataLimite.getFullYear() - 15);
            return new Date(data) >= dataLimite;
        };

        // Validação de documentos obrigatórios
        const validarDocumentosObrigatorios = () => {
            const obrigatorios = {
                equivalencia: ['historico', 'ementa', 'autorizacao'],
                horas_complementares: ['certificado', 'comprovante'],
                estagio: ['termo_compromisso', 'plano_atividades', 'relatorio']
            };

            const tiposPresentes = formData.documentos.map(d => d.tipo);
            const faltando = obrigatorios[tipo]?.filter(t => !tiposPresentes.includes(t)) || [];

            return faltando.length === 0;
        };

        const handleSubmit = () => {
            const newErrors = {};

            if (tipo === 'equivalencia') {
                if (!formData.materiaOrigem.codigo) newErrors.origemCodigo = 'Código obrigatório';
                if (!formData.materiaOrigem.nome) newErrors.origemNome = 'Nome obrigatório';
                if (!formData.materiaOrigem.dataConclusao) {
                    newErrors.dataConclusao = 'Data de conclusão obrigatória';
                } else if (!validarDataLimite(formData.materiaOrigem.dataConclusao)) {
                    newErrors.dataConclusao = 'Disciplina cursada há mais de 15 anos (limite legal)';
                }
                if (!formData.materiaOrigem.tipoInstituicao) newErrors.tipoInstituicao = 'Tipo de instituição obrigatório';
                if (!formData.materiaDestino.codigo) newErrors.destinoCodigo = 'Código obrigatório';

                // Validação especial para TCC
                if (formData.materiaOrigem.nome.toLowerCase().includes('tcc') ||
                    formData.materiaOrigem.nome.toLowerCase().includes('trabalho de conclusão')) {
                    newErrors.origemNome = 'TCC não pode ser aproveitado';
                }
            } else if (tipo === 'horas_complementares') {
                if (!formData.atividade) newErrors.atividade = 'Atividade obrigatória';
                if (!formData.cargaHoraria) newErrors.cargaHoraria = 'Carga horária obrigatória';
                if (!formData.periodoInicio || !formData.periodoFim) {
                    newErrors.periodo = 'Período completo obrigatório';
                } else {
                    // Validar duração mínima de 1 mês
                    const inicio = new Date(formData.periodoInicio);
                    const fim = new Date(formData.periodoFim);
                    const diffMeses = (fim - inicio) / (1000 * 60 * 60 * 24 * 30);
                    if (diffMeses < 1) {
                        newErrors.periodo = 'Atividade deve ter duração mínima de 1 mês';
                    }
                }

                // Validar limite por categoria
                const limites = {
                    'Iniciação Científica': 80,
                    'Monitoria': 80,
                    'Projeto de Extensão': 80,
                    'Participação em Congresso': 10,
                    'Curso de Curta Duração': 80,
                    'Empresa Júnior': 80,
                    'Estágio Não Obrigatório': 80
                };

                if (limites[formData.atividade] && parseInt(formData.cargaHoraria) > limites[formData.atividade]) {
                    newErrors.cargaHoraria = `Máximo ${limites[formData.atividade]}h para esta categoria`;
                }
            } else if (tipo === 'estagio') {
                if (!formData.empresa) newErrors.empresa = 'Empresa obrigatória';
                if (!formData.periodo) newErrors.periodo = 'Período obrigatório';
                if (!formData.cargaHoraria || parseInt(formData.cargaHoraria) < 200) {
                    newErrors.cargaHoraria = 'Mínimo de 200 horas para estágio obrigatório';
                }
                if (!formData.cargaHorariaDiaria) newErrors.cargaHorariaDiaria = 'Carga horária diária obrigatória';
                if (parseInt(formData.cargaHorariaDiaria) > 6) {
                    newErrors.cargaHorariaDiaria = 'Máximo 6 horas diárias permitidas';
                }
                if (!formData.cargaHorariaSemanal) newErrors.cargaHorariaSemanal = 'Carga horária semanal obrigatória';
                if (parseInt(formData.cargaHorariaSemanal) > 30) {
                    newErrors.cargaHorariaSemanal = 'Máximo 30 horas semanais permitidas';
                }
            }

            if (!validarDocumentosObrigatorios()) {
                newErrors.documentos = 'Faltam documentos obrigatórios. Verifique os tipos necessários.';
            }

            if (Object.keys(newErrors).length > 0) {
                setErrors(newErrors);
                return;
            }

            const novaSolicitacao = {
                ...formData,
                id: Date.now(),
                aluno: usuario.nome,
                matricula: usuario.matricula,
                dataEnvio: new Date().toLocaleString('pt-BR'),
                status: 'pendente',
                comentarios: []
            };

            onSave(novaSolicitacao);
            onClose();
        };

        return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold">Nova Solicitação</h3>
                        <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                            <X size={24}/>
                        </button>
                    </div>

                    {/* Avisos importantes por tipo */}
                    {tipo === 'equivalencia' && (
                        <div className="bg-blue-50 border-l-4 border-blue-400 p-3 mb-4">
                            <p className="text-sm text-blue-700">
                                <strong>Importante:</strong> Para aproveitamento de disciplinas, a ementa deve cobrir no
                                mínimo 90% do conteúdo da disciplina de destino.
                                Disciplinas cursadas há mais de 15 anos não podem ser aproveitadas.
                            </p>
                        </div>
                    )}

                    {tipo === 'horas_complementares' && (
                        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3 mb-4">
                            <p className="text-sm text-yellow-700">
                                <strong>Atenção:</strong> Você precisa cumprir 190h totais, sendo 140h que podem vir do
                                BTI e 50h obrigatórias após ingresso no BES.
                                Cada categoria tem limite máximo de horas.
                            </p>
                        </div>
                    )}

                    {tipo === 'estagio' && (
                        <div className="bg-green-50 border-l-4 border-green-400 p-3 mb-4">
                            <p className="text-sm text-green-700">
                                <strong>Requisitos:</strong> Estágio obrigatório deve ter mínimo 200h, máximo 6h/dia e
                                30h/semana.
                                Deve ser realizado após ingresso no BES. Estágios não-obrigatórios contam apenas como
                                horas complementares.
                            </p>
                        </div>
                    )}

                    <div className="space-y-4">
                        {/* Tipo de Solicitação */}
                        <div>
                            <label className="block text-sm font-medium mb-2">Tipo de Solicitação</label>
                            <select
                                value={tipo}
                                onChange={(e) => {
                                    setTipo(e.target.value);
                                    setFormData(prev => ({...prev, tipo: e.target.value}));
                                    setErrors({});
                                }}
                                className="w-full p-2 border rounded-lg"
                            >
                                <option value="equivalencia">Equivalência de Disciplina</option>
                                <option value="horas_complementares">Horas Complementares</option>
                                <option value="estagio">Estágio Obrigatório</option>
                            </select>
                        </div>

                        {/* Campos específicos por tipo */}
                        {tipo === 'equivalencia' && (
                            <>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <h4 className="font-semibold mb-2">Disciplina de Origem</h4>
                                        <input
                                            placeholder="Código"
                                            className={`w-full p-2 border rounded mb-2 ${errors.origemCodigo ? 'border-red-500' : ''}`}
                                            value={formData.materiaOrigem.codigo}
                                            onChange={(e) => setFormData(prev => ({
                                                ...prev,
                                                materiaOrigem: {...prev.materiaOrigem, codigo: e.target.value}
                                            }))}
                                        />
                                        <input
                                            placeholder="Nome da Disciplina"
                                            className={`w-full p-2 border rounded mb-2 ${errors.origemNome ? 'border-red-500' : ''}`}
                                            value={formData.materiaOrigem.nome}
                                            onChange={(e) => setFormData(prev => ({
                                                ...prev,
                                                materiaOrigem: {...prev.materiaOrigem, nome: e.target.value}
                                            }))}
                                        />
                                        {errors.origemNome && (
                                            <p className="text-red-500 text-xs mb-2">{errors.origemNome}</p>
                                        )}
                                        <input
                                            placeholder="Carga Horária"
                                            type="number"
                                            className="w-full p-2 border rounded mb-2"
                                            value={formData.materiaOrigem.cargaHoraria}
                                            onChange={(e) => setFormData(prev => ({
                                                ...prev,
                                                materiaOrigem: {...prev.materiaOrigem, cargaHoraria: e.target.value}
                                            }))}
                                        />
                                        <input
                                            placeholder="Instituição"
                                            className="w-full p-2 border rounded mb-2"
                                            value={formData.materiaOrigem.instituicao}
                                            onChange={(e) => setFormData(prev => ({
                                                ...prev,
                                                materiaOrigem: {...prev.materiaOrigem, instituicao: e.target.value}
                                            }))}
                                        />
                                        <select
                                            className={`w-full p-2 border rounded mb-2 ${errors.tipoInstituicao ? 'border-red-500' : ''}`}
                                            value={formData.materiaOrigem.tipoInstituicao}
                                            onChange={(e) => setFormData(prev => ({
                                                ...prev,
                                                materiaOrigem: {...prev.materiaOrigem, tipoInstituicao: e.target.value}
                                            }))}
                                        >
                                            <option value="">Tipo de Instituição/Curso</option>
                                            <option value="tecnico">Educação Profissional Técnica</option>
                                            <option value="graduacao">Graduação</option>
                                            <option value="pos_stricto">Pós-Graduação Stricto Sensu</option>
                                        </select>
                                        <select
                                            className="w-full p-2 border rounded mb-2"
                                            value={formData.materiaOrigem.paisOrigem}
                                            onChange={(e) => setFormData(prev => ({
                                                ...prev,
                                                materiaOrigem: {...prev.materiaOrigem, paisOrigem: e.target.value}
                                            }))}
                                        >
                                            <option value="Brasil">Brasil</option>
                                            <option value="Exterior">Exterior</option>
                                        </select>
                                        <label className="block text-xs text-gray-600 mb-1">Data de Conclusão da
                                            Disciplina</label>
                                        <input
                                            type="date"
                                            className={`w-full p-2 border rounded ${errors.dataConclusao ? 'border-red-500' : ''}`}
                                            value={formData.materiaOrigem.dataConclusao}
                                            onChange={(e) => setFormData(prev => ({
                                                ...prev,
                                                materiaOrigem: {...prev.materiaOrigem, dataConclusao: e.target.value}
                                            }))}
                                            max={new Date().toISOString().split('T')[0]}
                                            min={new Date(new Date().setFullYear(new Date().getFullYear() - 15)).toISOString().split('T')[0]}
                                        />
                                        {errors.dataConclusao && (
                                            <p className="text-red-500 text-xs mt-1">{errors.dataConclusao}</p>
                                        )}
                                    </div>

                                    <div>
                                        <h4 className="font-semibold mb-2">Disciplina de Destino (BES)</h4>
                                        <select
                                            className={`w-full p-2 border rounded mb-2 ${errors.destinoCodigo ? 'border-red-500' : ''}`}
                                            value={formData.materiaDestino.codigo}
                                            onChange={(e) => {
                                                const disc = disciplinas.find(d => d.codigo === e.target.value);
                                                setFormData(prev => ({
                                                    ...prev,
                                                    materiaDestino: disc ? {
                                                        codigo: disc.codigo,
                                                        nome: disc.nome,
                                                        cargaHoraria: disc.cargaHoraria
                                                    } : prev.materiaDestino
                                                }));
                                            }}
                                        >
                                            <option value="">Selecione...</option>
                                            {disciplinas.filter(disc =>
                                                !disc.nome.toLowerCase().includes('tcc') &&
                                                !disc.nome.toLowerCase().includes('trabalho de conclusão')
                                            ).map(disc => (
                                                <option key={disc.codigo} value={disc.codigo}>
                                                    {disc.codigo} - {disc.nome}
                                                </option>
                                            ))}
                                        </select>
                                        {formData.materiaDestino.nome && (
                                            <div className="text-sm text-gray-600">
                                                <p>{formData.materiaDestino.nome}</p>
                                                <p>Carga Horária: {formData.materiaDestino.cargaHoraria}h</p>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Documentos obrigatórios para equivalência */}
                                <div className="bg-gray-50 p-3 rounded">
                                    <p className="text-sm font-medium mb-2">Documentos Obrigatórios:</p>
                                    <ul className="text-xs text-gray-600 list-disc ml-5">
                                        <li>Histórico escolar original atualizado</li>
                                        <li>Ementa/Programa da disciplina</li>
                                        <li>Comprovante de autorização/reconhecimento do
                                            curso {formData.materiaOrigem.paisOrigem === 'Brasil' ? '(MEC)' : '(órgão competente do país)'}</li>
                                    </ul>
                                </div>
                            </>
                        )}

                        {tipo === 'horas_complementares' && (
                            <>
                                <div>
                                    <label className="block text-sm font-medium mb-2">Tipo de Atividade</label>
                                    <select
                                        className={`w-full p-2 border rounded ${errors.atividade ? 'border-red-500' : ''}`}
                                        value={formData.atividade}
                                        onChange={(e) => setFormData(prev => ({...prev, atividade: e.target.value}))}
                                    >
                                        <option value="">Selecione...</option>
                                        <optgroup label="Atividades Técnicas/Científicas (máx. 80h cada)">
                                            <option value="Iniciação Científica">Iniciação Científica</option>
                                            <option value="Monitoria">Monitoria</option>
                                            <option value="Projeto de Extensão">Projeto de Extensão</option>
                                            <option value="Projeto de Pesquisa">Projeto de Pesquisa</option>
                                            <option value="Curso de Curta Duração">Curso de Curta Duração</option>
                                            <option value="Empresa Júnior">Empresa Júnior</option>
                                            <option value="Estágio Não Obrigatório">Estágio Não Obrigatório</option>
                                        </optgroup>
                                        <optgroup label="Atividades Acadêmicas">
                                            <option value="Participação em Congresso">Participação em Congresso (máx.
                                                10h)
                                            </option>
                                            <option value="Publicação de Artigo">Publicação de Artigo (máx. 80h)
                                            </option>
                                            <option value="Organização de Evento">Organização de Evento (máx. 80h)
                                            </option>
                                        </optgroup>
                                    </select>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Período de Realização</label>
                                        <div className="grid grid-cols-2 gap-2">
                                            <input
                                                type="date"
                                                placeholder="Início"
                                                className={`w-full p-2 border rounded ${errors.periodo ? 'border-red-500' : ''}`}
                                                value={formData.periodoInicio}
                                                onChange={(e) => setFormData(prev => ({
                                                    ...prev,
                                                    periodoInicio: e.target.value
                                                }))}
                                            />
                                            <input
                                                type="date"
                                                placeholder="Fim"
                                                className={`w-full p-2 border rounded ${errors.periodo ? 'border-red-500' : ''}`}
                                                value={formData.periodoFim}
                                                onChange={(e) => setFormData(prev => ({
                                                    ...prev,
                                                    periodoFim: e.target.value
                                                }))}
                                            />
                                        </div>
                                        {errors.periodo && (
                                            <p className="text-red-500 text-xs mt-1">{errors.periodo}</p>
                                        )}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Carga Horária</label>
                                        <input
                                            type="number"
                                            placeholder="Horas"
                                            className={`w-full p-2 border rounded ${errors.cargaHoraria ? 'border-red-500' : ''}`}
                                            value={formData.cargaHoraria}
                                            onChange={(e) => setFormData(prev => ({
                                                ...prev,
                                                cargaHoraria: e.target.value
                                            }))}
                                        />
                                        {errors.cargaHoraria && (
                                            <p className="text-red-500 text-xs mt-1">{errors.cargaHoraria}</p>
                                        )}
                                    </div>
                                </div>

                                {/* Informativo sobre ciclos */}
                                <div className="bg-blue-50 p-3 rounded text-xs">
                                    <p className="font-medium mb-1">Lembre-se:</p>
                                    <p>• Atividades do BTI (1º ciclo): contam até 140h</p>
                                    <p>• Atividades após ingresso no BES: mínimo 50h obrigatórias</p>
                                    <p>• Total necessário: 190h</p>
                                </div>
                            </>
                        )}

                        {tipo === 'estagio' && (
                            <>
                                <div className="mb-3">
                                    <label className="block text-sm font-medium mb-2">Tipo de Solicitação</label>
                                    <div className="space-y-2">
                                        <label className="flex items-center">
                                            <input
                                                type="radio"
                                                name="tipoSolicitacao"
                                                value="aproveitamento"
                                                checked={formData.tipoSolicitacao === 'aproveitamento'}
                                                onChange={(e) => setFormData(prev => ({
                                                    ...prev,
                                                    tipoSolicitacao: e.target.value
                                                }))}
                                                className="mr-2"
                                            />
                                            <span>Aproveitamento de Estágio Obrigatório</span>
                                        </label>
                                        <label className="flex items-center">
                                            <input
                                                type="radio"
                                                name="tipoSolicitacao"
                                                value="dispensa"
                                                checked={formData.tipoSolicitacao === 'dispensa'}
                                                onChange={(e) => setFormData(prev => ({
                                                    ...prev,
                                                    tipoSolicitacao: e.target.value
                                                }))}
                                                className="mr-2"
                                            />
                                            <span>Dispensa por Experiência Profissional</span>
                                        </label>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        {formData.tipoSolicitacao === 'dispensa' ? 'Empresa/Organização' : 'Local do Estágio'}
                                    </label>
                                    <input
                                        type="text"
                                        className={`w-full p-2 border rounded ${errors.empresa ? 'border-red-500' : ''}`}
                                        value={formData.empresa}
                                        onChange={(e) => setFormData(prev => ({...prev, empresa: e.target.value}))}
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Período</label>
                                        <input
                                            type="text"
                                            placeholder="Ex: 01/03/2023 - 30/06/2023"
                                            className={`w-full p-2 border rounded ${errors.periodo ? 'border-red-500' : ''}`}
                                            value={formData.periodo}
                                            onChange={(e) => setFormData(prev => ({...prev, periodo: e.target.value}))}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Carga Horária Total</label>
                                        <input
                                            type="number"
                                            placeholder="Mínimo 200h"
                                            className={`w-full p-2 border rounded ${errors.cargaHoraria ? 'border-red-500' : ''}`}
                                            value={formData.cargaHoraria}
                                            onChange={(e) => setFormData(prev => ({
                                                ...prev,
                                                cargaHoraria: e.target.value
                                            }))}
                                        />
                                        {errors.cargaHoraria && (
                                            <p className="text-red-500 text-xs mt-1">{errors.cargaHoraria}</p>
                                        )}
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Carga Horária Diária</label>
                                        <input
                                            type="number"
                                            placeholder="Máximo 6h/dia"
                                            className={`w-full p-2 border rounded ${errors.cargaHorariaDiaria ? 'border-red-500' : ''}`}
                                            value={formData.cargaHorariaDiaria}
                                            onChange={(e) => setFormData(prev => ({
                                                ...prev,
                                                cargaHorariaDiaria: e.target.value
                                            }))}
                                        />
                                        {errors.cargaHorariaDiaria && (
                                            <p className="text-red-500 text-xs mt-1">{errors.cargaHorariaDiaria}</p>
                                        )}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Carga Horária Semanal</label>
                                        <input
                                            type="number"
                                            placeholder="Máximo 30h/semana"
                                            className={`w-full p-2 border rounded ${errors.cargaHorariaSemanal ? 'border-red-500' : ''}`}
                                            value={formData.cargaHorariaSemanal}
                                            onChange={(e) => setFormData(prev => ({
                                                ...prev,
                                                cargaHorariaSemanal: e.target.value
                                            }))}
                                        />
                                        {errors.cargaHorariaSemanal && (
                                            <p className="text-red-500 text-xs mt-1">{errors.cargaHorariaSemanal}</p>
                                        )}
                                    </div>
                                </div>

                                {/* Documentos obrigatórios por tipo */}
                                <div className="bg-gray-50 p-3 rounded">
                                    <p className="text-sm font-medium mb-2">Documentos Obrigatórios:</p>
                                    <ul className="text-xs text-gray-600 list-disc ml-5">
                                        {formData.tipoSolicitacao === 'dispensa' ? (
                                            <>
                                                <li>Contrato de trabalho ou documento similar</li>
                                                <li>Plano de atividades desenvolvidas</li>
                                                <li>Relatório validado pela organização</li>
                                                <li>Declaração do docente orientador UFRN</li>
                                            </>
                                        ) : (
                                            <>
                                                <li>Termo de Compromisso de Estágio</li>
                                                <li>Plano de Atividades</li>
                                                <li>Relatório Final de Estágio</li>
                                            </>
                                        )}
                                    </ul>
                                </div>
                            </>
                        )}

                        {/* Upload de Documentos com tipos específicos */}
                        <div>
                            <label className="block text-sm font-medium mb-2">
                                Documentos Comprobatórios
                                {errors.documentos && (
                                    <span className="text-red-500 text-xs ml-2">{errors.documentos}</span>
                                )}
                            </label>

                            {/* Seletor de tipo de documento */}
                            <div className="mb-3 p-3 bg-gray-50 rounded">
                                <p className="text-sm font-medium mb-2">Tipo do documento a anexar:</p>
                                <select
                                    id="tipo-documento"
                                    className="w-full p-2 border rounded"
                                    defaultValue=""
                                >
                                    <option value="">Selecione o tipo...</option>
                                    {tipo === 'equivalencia' && (
                                        <>
                                            <option value="historico">Histórico Escolar</option>
                                            <option value="ementa">Ementa/Programa da Disciplina</option>
                                            <option value="autorizacao">Comprovante de Autorização do Curso</option>
                                            <option value="outros">Outros</option>
                                        </>
                                    )}
                                    {tipo === 'horas_complementares' && (
                                        <>
                                            <option value="certificado">Certificado de Participação</option>
                                            <option value="comprovante">Comprovante de Atividade</option>
                                            <option value="declaracao">Declaração</option>
                                            <option value="outros">Outros</option>
                                        </>
                                    )}
                                    {tipo === 'estagio' && (
                                        <>
                                            <option value="termo_compromisso">Termo de Compromisso</option>
                                            <option value="plano_atividades">Plano de Atividades</option>
                                            <option value="relatorio">Relatório de Atividades</option>
                                            <option value="contrato">Contrato de Trabalho</option>
                                            <option value="declaracao_orientador">Declaração do Orientador</option>
                                            <option value="outros">Outros</option>
                                        </>
                                    )}
                                </select>
                            </div>

                            <FileUpload
                                onFileSelect={(fileData) => {
                                    const tipoSelecionado = document.getElementById('tipo-documento').value;
                                    if (!tipoSelecionado) {
                                        addNotificacao('erro', 'Selecione o tipo do documento antes de fazer upload');
                                        return;
                                    }

                                    const fileComTipo = {...fileData, tipo: tipoSelecionado};
                                    setFormData(prev => ({
                                        ...prev,
                                        documentos: [...prev.documentos, fileComTipo]
                                    }));
                                    setErrors(prev => ({...prev, documentos: ''}));
                                    document.getElementById('tipo-documento').value = '';
                                }}
                            />

                            {formData.documentos.length > 0 && (
                                <div className="mt-3 space-y-2">
                                    {formData.documentos.map((doc, idx) => (
                                        <div key={idx}
                                             className="flex items-center justify-between p-2 bg-gray-50 rounded">
                                            <div className="flex items-center gap-2">
                                                <FileText size={16}/>
                                                <span className="text-sm">{doc.nome}</span>
                                                <span className="text-xs text-gray-500 bg-gray-200 px-2 py-1 rounded">
                        {doc.tipo}
                      </span>
                                            </div>
                                            <button
                                                onClick={() => setFormData(prev => ({
                                                    ...prev,
                                                    documentos: prev.documentos.filter((_, i) => i !== idx)
                                                }))}
                                                className="text-red-500 hover:text-red-700"
                                            >
                                                <Trash2 size={16}/>
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 mt-6">
                        <button
                            onClick={onClose}
                            className="px-4 py-2 border rounded-lg hover:bg-gray-50"
                        >
                            Cancelar
                        </button>
                        <button
                            onClick={handleSubmit}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                        >
                            Enviar Solicitação
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    // Página de Solicitações (Aluno vê apenas suas, outros perfis veem todas)
    const PaginaSolicitacoes = () => {
        const [filtro, setFiltro] = useState('todas');
        const [busca, setBusca] = useState('');
        const [ordenacao, setOrdenacao] = useState('data-desc');
        const [modalNovaAberto, setModalNovaAberto] = useState(false);
        const [solicitacaoDetalhes, setSolicitacaoDetalhes] = useState(null);

        const ITENS_POR_PAGINA = 5;

        // Filtrar solicitações baseado no perfil
        let solicitacoesFiltradas = solicitacoes.filter(s => {
            if (perfil === 'aluno' && s.matricula !== usuario.matricula) return false;
            if (filtro !== 'todas' && s.status !== filtro) return false;
            if (busca && !s.aluno.toLowerCase().includes(busca.toLowerCase()) &&
                !s.matricula.includes(busca) &&
                !(s.tipo === 'equivalencia' &&
                    (s.materiaOrigem.nome.toLowerCase().includes(busca.toLowerCase()) ||
                        s.materiaDestino.nome.toLowerCase().includes(busca.toLowerCase())))) return false;
            return true;
        });

        // Aplicar ordenação
        solicitacoesFiltradas = [...solicitacoesFiltradas].sort((a, b) => {
            switch (ordenacao) {
                case 'data-asc':
                    return new Date(a.dataEnvio) - new Date(b.dataEnvio);
                case 'data-desc':
                    return new Date(b.dataEnvio) - new Date(a.dataEnvio);
                case 'status':
                    { const statusOrder = {pendente: 0, revisao: 1, aprovado: 2, rejeitado: 3};
                    return statusOrder[a.status] - statusOrder[b.status]; }
                case 'tipo':
                    return a.tipo.localeCompare(b.tipo);
                default:
                    return 0;
            }
        });

        // Paginação
        const paginaAtual = paginacoes.solicitacoes;
        const inicio = (paginaAtual - 1) * ITENS_POR_PAGINA;
        const solicitacoesPaginadas = solicitacoesFiltradas.slice(inicio, inicio + ITENS_POR_PAGINA);

        const handleNovaSolicitacao = (novaSolicitacao) => {
            setSolicitacoes(prev => [...prev, novaSolicitacao]);
            addNotificacao('sucesso', 'Solicitação criada com sucesso!');
        };

        return (
            <div>
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">
                        {perfil === 'aluno' ? 'Minhas Solicitações' : 'Todas as Solicitações'}
                    </h2>
                    {perfil === 'aluno' && (
                        <button
                            onClick={() => setModalNovaAberto(true)}
                            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            <Plus size={20}/>
                            Nova Solicitação
                        </button>
                    )}
                </div>

                {/* Filtros e Busca */}
                <div className="bg-white rounded-lg shadow p-4 mb-6">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="md:col-span-2">
                            <input
                                type="text"
                                placeholder="Buscar por nome, matrícula ou disciplina..."
                                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                value={busca}
                                onChange={(e) => setBusca(e.target.value)}
                            />
                        </div>
                        <select
                            className="p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                            value={filtro}
                            onChange={(e) => setFiltro(e.target.value)}
                        >
                            <option value="todas">Todos os Status</option>
                            <option value="pendente">Pendentes</option>
                            <option value="revisao">Em Revisão</option>
                            <option value="aprovado">Aprovadas</option>
                            <option value="rejeitado">Rejeitadas</option>
                        </select>
                        <select
                            className="p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                            value={ordenacao}
                            onChange={(e) => setOrdenacao(e.target.value)}
                        >
                            <option value="data-desc">Mais Recentes</option>
                            <option value="data-asc">Mais Antigas</option>
                            <option value="status">Por Status</option>
                            <option value="tipo">Por Tipo</option>
                        </select>
                    </div>

                    {/* Resumo dos filtros */}
                    <div className="mt-3 text-sm text-gray-600">
                        Mostrando {solicitacoesPaginadas.length} de {solicitacoesFiltradas.length} solicitações
                    </div>
                </div>

                {/* Lista de Solicitações */}
                <div className="space-y-4">
                    {solicitacoesPaginadas.map(solicitacao => (
                        <div key={solicitacao.id}
                             className="bg-white rounded-lg shadow hover:shadow-md transition-shadow p-4">
                            <div className="flex justify-between items-start">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className="font-semibold">{solicitacao.aluno}</span>
                                        {perfil !== 'aluno' && (
                                            <span
                                                className="text-sm text-gray-500 font-mono">Mat: {solicitacao.matricula}</span>
                                        )}
                                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                                            solicitacao.status === 'pendente' ? 'bg-yellow-100 text-yellow-800' :
                                                solicitacao.status === 'aprovado' ? 'bg-green-100 text-green-800' :
                                                    solicitacao.status === 'rejeitado' ? 'bg-red-100 text-red-800' :
                                                        'bg-orange-100 text-orange-800'
                                        }`}>
                      {solicitacao.status.toUpperCase()}
                    </span>
                                    </div>

                                    <div className="text-sm text-gray-600 space-y-1">
                                        <p className="flex items-center gap-2">
                                            <span className="font-medium">Tipo:</span>
                                            {solicitacao.tipo.replace('_', ' ').toUpperCase()}
                                        </p>
                                        <p className="flex items-center gap-2">
                                            <Calendar size={14}/>
                                            {solicitacao.dataEnvio}
                                        </p>
                                        {solicitacao.tipo === 'equivalencia' && (
                                            <p className="text-blue-600">
                                                {solicitacao.materiaOrigem.nome} → {solicitacao.materiaDestino.nome}
                                            </p>
                                        )}
                                        {solicitacao.tipo === 'horas_complementares' && (
                                            <p className="text-purple-600">
                                                {solicitacao.atividade} - {solicitacao.cargaHoraria}h
                                            </p>
                                        )}
                                        {solicitacao.tipo === 'estagio' && (
                                            <p className="text-green-600">
                                                {solicitacao.empresa} - {solicitacao.periodo}
                                            </p>
                                        )}
                                    </div>

                                    <div className="flex items-center gap-4 mt-2 text-sm">
                    <span className="flex items-center gap-1 text-gray-500">
                      <FileText size={14}/>
                        {solicitacao.documentos.length} documento(s)
                    </span>
                                        {solicitacao.comentarios.length > 0 && (
                                            <span className="flex items-center gap-1 text-blue-600">
                        <MessageSquare size={14}/>
                                                {solicitacao.comentarios.length} comentário(s)
                      </span>
                                        )}
                                    </div>
                                </div>

                                <div className="flex gap-2 ml-4">
                                    <button
                                        onClick={() => setSolicitacaoDetalhes(solicitacao)}
                                        className="p-2 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                                        title="Ver Detalhes"
                                    >
                                        <Eye size={20}/>
                                    </button>

                                    {perfil !== 'aluno' && solicitacao.status === 'pendente' && (
                                        <button
                                            onClick={() => setSolicitacaoDetalhes(solicitacao)}
                                            className="p-2 text-green-600 hover:bg-green-50 rounded transition-colors"
                                            title="Analisar"
                                        >
                                            <Search size={20}/>
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {solicitacoesFiltradas.length === 0 && (
                    <div className="bg-gray-50 rounded-lg p-8 text-center">
                        <p className="text-gray-500">Nenhuma solicitação encontrada.</p>
                        {perfil === 'aluno' && (
                            <button
                                onClick={() => setModalNovaAberto(true)}
                                className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                            >
                                Criar Nova Solicitação
                            </button>
                        )}
                    </div>
                )}

                {/* Paginação */}
                <Paginacao
                    totalItens={solicitacoesFiltradas.length}
                    itensPorPagina={ITENS_POR_PAGINA}
                    paginaAtual={paginaAtual}
                    onChangePagina={(nova) => setPaginacoes(prev => ({...prev, solicitacoes: nova}))}
                />

                {/* Modais */}
                {modalNovaAberto && (
                    <ModalNovaSolicitacao
                        onClose={() => setModalNovaAberto(false)}
                        onSave={handleNovaSolicitacao}
                    />
                )}

                {solicitacaoDetalhes && (
                    <ModalDetalhesSolicitacao
                        solicitacao={solicitacaoDetalhes}
                        onClose={() => setSolicitacaoDetalhes(null)}
                        perfil={perfil}
                        onUpdateStatus={(id, novoStatus, comentario) => {
                            setSolicitacoes(prev => prev.map(s => {
                                if (s.id === id) {
                                    const updated = {...s, status: novoStatus};
                                    if (comentario) {
                                        updated.comentarios = [...s.comentarios, {
                                            autor: perfil === 'secretario' ? 'Secretaria' : 'Coordenação',
                                            data: new Date().toLocaleString('pt-BR'),
                                            texto: comentario
                                        }];
                                    }
                                    return updated;
                                }
                                return s;
                            }));
                            setSolicitacaoDetalhes(null);
                        }}
                    />
                )}
            </div>
        );
    };


    // Modal de Detalhes da Solicitação
    const ModalDetalhesSolicitacao = ({solicitacao, onClose, perfil, onUpdateStatus}) => {
        const [novoComentario, setNovoComentario] = useState('');
        const [acao, setAcao] = useState('');
        const [novosDocumentos, setNovosDocumentos] = useState([]);
        const [enviandoResposta, setEnviandoResposta] = useState(false);

        const handleAcao = (novaAcao, comentario) => {
            // Usar comentário padrão apenas para aprovação se não houver comentário
            const comentarioFinal = comentario && comentario.trim()
                ? comentario
                : (novaAcao === 'aprovado' ? 'Solicitação aprovada conforme análise da documentação.' : '');

            // Executar a atualização
            onUpdateStatus(solicitacao.id, novaAcao, comentarioFinal);

            // Mensagem de sucesso
            const mensagens = {
                'aprovado': 'Solicitação aprovada com sucesso',
                'revisao': 'Solicitação enviada para revisão. O aluno receberá notificação.',
                'rejeitado': 'Solicitação rejeitada'
            };

            addNotificacao('sucesso', mensagens[novaAcao] || 'Solicitação atualizada');

            // Limpar comentário após ação
            setNovoComentario('');
        };

        const handleResponderRevisao = async () => {
            if (!novoComentario && novosDocumentos.length === 0) {
                addNotificacao('erro', 'Adicione uma resposta ou novos documentos');
                return;
            }

            setEnviandoResposta(true);

            // Simular envio com delay
            setTimeout(() => {
                // Atualizar solicitação com novos documentos
                const solicitacaoAtualizada = {
                    ...solicitacao,
                    status: 'pendente',
                    documentos: [...solicitacao.documentos, ...novosDocumentos],
                    comentarios: [...solicitacao.comentarios, {
                        autor: usuario.nome,
                        data: new Date().toLocaleString('pt-BR'),
                        texto: novoComentario || 'Documentação atualizada conforme solicitado.'
                    }]
                };

                setSolicitacoes(prev => prev.map(s =>
                    s.id === solicitacao.id ? solicitacaoAtualizada : s
                ));

                setEnviandoResposta(false);
                addNotificacao('sucesso', 'Resposta enviada com sucesso. Aguarde nova análise.');
                onClose();
            }, 1500);
        };

    const handleDownload = async (documento) => {
            try {
                // Simular verificação se o documento existe
                if (!documento.url || documento.url === '#') {
                    throw new Error('Documento não disponível para download');
                }

                addNotificacao('info', `Iniciando download de ${documento.nome}...`);

                // Em produção, aqui seria feita a requisição real
                const link = document.createElement('a');
                link.href = documento.url;
                link.download = documento.nome;
                link.click();

            } catch (error) {
                addNotificacao('erro', `Erro ao baixar arquivo: ${error.message}`);
            }
        };

    const handleVisualizarDocumento = (documento) => {
            try {
                if (documento.tipo === 'imagem' || documento.nome.match(/\.(jpg|jpeg|png)$/i)) {
                    // Abrir imagem em nova aba
                    window.open(documento.url, '_blank');
                } else if (documento.nome.match(/\.pdf$/i)) {
                    // Para PDFs, também abrir em nova aba
                    window.open(documento.url, '_blank');
                } else {
                    // Para outros tipos, fazer download
                    handleDownload(documento);
                }
            } catch (error) {
                addNotificacao('erro', 'Erro ao visualizar documento: ' + error.message);
            }
        };

    return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white rounded-lg p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold">Detalhes da Solicitação #{solicitacao.id}</h3>
                        <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                            <X size={24}/>
                        </button>
                    </div>

                    {/* Informações Gerais */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                        <div>
                            <p className="text-sm text-gray-600">Aluno</p>
                            <p className="font-semibold">{solicitacao.aluno}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Matrícula</p>
                            <p className="font-semibold">{solicitacao.matricula}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Tipo</p>
                            <p className="font-semibold">{solicitacao.tipo.replace('_', ' ').toUpperCase()}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Status</p>
                            <span className={`px-2 py-1 rounded text-sm font-medium ${
                                solicitacao.status === 'pendente' ? 'bg-yellow-100 text-yellow-800' :
                                    solicitacao.status === 'aprovado' ? 'bg-green-100 text-green-800' :
                                        solicitacao.status === 'rejeitado' ? 'bg-red-100 text-red-800' :
                                            'bg-orange-100 text-orange-800'
                            }`}>
                {solicitacao.status.toUpperCase()}
              </span>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Data de Envio</p>
                            <p className="font-semibold">{solicitacao.dataEnvio}</p>
                        </div>
                        {perfil === 'coordenador' && regrasEquivalencia.length > 0 && solicitacao.tipo === 'equivalencia' && (
                            <div>
                                <p className="text-sm text-gray-600">Regra de Equivalência</p>
                                {regrasEquivalencia.find(r =>
                                    r.origem.codigo === solicitacao.materiaOrigem.codigo &&
                                    r.destino.codigo === solicitacao.materiaDestino.codigo
                                ) ? (
                                    <span className="text-green-600 font-medium">Existe regra cadastrada</span>
                                ) : (
                                    <span className="text-gray-500">Sem regra cadastrada</span>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Detalhes Específicos */}
                    <div className="bg-gray-50 rounded-lg p-4 mb-6">
                        <h4 className="font-semibold mb-3">Detalhes da Solicitação</h4>

                        {solicitacao.tipo === 'equivalencia' && (
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-sm text-gray-600 mb-1">Disciplina de Origem</p>
                                    <p className="font-medium">{solicitacao.materiaOrigem.codigo} - {solicitacao.materiaOrigem.nome}</p>
                                    <p className="text-sm">Instituição: {solicitacao.materiaOrigem.instituicao}</p>
                                    <p className="text-sm">Carga Horária: {solicitacao.materiaOrigem.cargaHoraria}h</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 mb-1">Disciplina de Destino</p>
                                    <p className="font-medium">{solicitacao.materiaDestino.codigo} - {solicitacao.materiaDestino.nome}</p>
                                    <p className="text-sm">Carga Horária: {solicitacao.materiaDestino.cargaHoraria}h</p>
                                </div>
                            </div>
                        )}

                        {solicitacao.tipo === 'horas_complementares' && (
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-sm text-gray-600">Atividade</p>
                                    <p className="font-medium">{solicitacao.atividade}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Período</p>
                                    <p className="font-medium">{solicitacao.periodo}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Carga Horária</p>
                                    <p className="font-medium">{solicitacao.cargaHoraria}h</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Limite da Categoria</p>
                                    <p className="font-medium">80h</p>
                                </div>
                            </div>
                        )}

                        {solicitacao.tipo === 'estagio' && (
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-sm text-gray-600">Empresa</p>
                                    <p className="font-medium">{solicitacao.empresa}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Período</p>
                                    <p className="font-medium">{solicitacao.periodo}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Carga Horária Total</p>
                                    <p className="font-medium">{solicitacao.cargaHoraria}h</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Situação</p>
                                    <p className="font-medium">Em análise</p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Documentos */}
                    <div className="mb-6">
                        <h4 className="font-semibold mb-3">Documentos Anexados ({solicitacao.documentos.length})</h4>
                        <div className="space-y-2">
                            {solicitacao.documentos.map((doc, idx) => (
                                <div key={idx}
                                     className="flex items-center justify-between p-3 bg-gray-50 rounded hover:bg-gray-100 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <FileText size={20} className="text-gray-500"/>
                                        <div>
                                            <p className="font-medium">{doc.nome}</p>
                                            <p className="text-sm text-gray-500">
                                                Tipo: {doc.tipo} | Tamanho: {(doc.tamanho / 1024 / 1024).toFixed(2)} MB
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => handleVisualizarDocumento(doc)}
                                            className="flex items-center gap-2 px-3 py-1 text-blue-600 hover:bg-blue-50 rounded"
                                            title="Visualizar"
                                        >
                                            <Eye size={16}/>
                                        </button>
                                        <button
                                            onClick={() => handleDownload(doc)}
                                            className="flex items-center gap-2 px-3 py-1 text-gray-600 hover:bg-gray-200 rounded"
                                            title="Baixar"
                                        >
                                            <Download size={16}/>
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Comentários */}
                    <div className="mb-6">
                        <h4 className="font-semibold mb-3">Histórico de Comentários
                            ({solicitacao.comentarios.length})</h4>
                        {solicitacao.comentarios.length > 0 ? (
                            <div className="space-y-3 max-h-60 overflow-y-auto">
                                {solicitacao.comentarios.map((com, idx) => (
                                    <div key={idx} className="bg-gray-50 rounded p-3">
                                        <div className="flex justify-between items-start mb-1">
                                            <div className="flex items-center gap-2">
                                                <User size={16} className="text-gray-500"/>
                                                <span className="font-medium text-sm">{com.autor}</span>
                                            </div>
                                            <div className="flex items-center gap-1 text-xs text-gray-500">
                                                <Calendar size={12}/>
                                                {com.data}
                                            </div>
                                        </div>
                                        <p className="text-sm ml-6">{com.texto}</p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-gray-500 text-sm bg-gray-50 p-4 rounded text-center">
                                Nenhum comentário até o momento.
                            </p>
                        )}
                    </div>

                    {perfil !== 'aluno' && (solicitacao.status === 'pendente' || solicitacao.status === 'revisao') && (
                        <div className="border-t pt-4">
                            <h4 className="font-semibold mb-3">Análise da Solicitação</h4>

                            <div className="mb-4">
                                <label className="block text-sm font-medium mb-2">Parecer/Comentário</label>
                                <textarea
                                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                    rows="3"
                                    placeholder="Adicione um comentário sobre a análise (obrigatório para rejeição e solicitar ajustes)..."
                                    value={novoComentario}
                                    onChange={(e) => setNovoComentario(e.target.value)}
                                />
                            </div>

                            <div className="flex gap-3 justify-end">
                                <button
                                    onClick={() => {
                                        if (!novoComentario.trim()) {
                                            addNotificacao('erro', 'É obrigatório adicionar um comentário ao solicitar ajustes');
                                            return;
                                        }
                                        handleAcao('revisao', novoComentario);
                                    }}
                                    className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
                                >
                                    <Edit size={20}/>
                                    Solicitar Ajustes
                                </button>
                                {perfil === 'coordenador' && (
                                    <>
                                        <button
                                            onClick={() => {
                                                if (!novoComentario.trim()) {
                                                    addNotificacao('erro', 'É obrigatório adicionar uma justificativa para rejeição');
                                                    return;
                                                }
                                                handleAcao('rejeitado', novoComentario);
                                            }}
                                            className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                                        >
                                            <X size={20}/>
                                            Rejeitar
                                        </button>
                                        <button
                                            onClick={() => handleAcao('aprovado', novoComentario)}
                                            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                                        >
                                            <Check size={20}/>
                                            Aprovar Solicitação
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Responder a revisão - apenas para aluno em suas próprias solicitações */}
                    {perfil === 'aluno' && solicitacao.status === 'revisao' && solicitacao.matricula === usuario.matricula && (
                        <div className="border-t pt-4">
                            <h4 className="font-semibold mb-3">Responder aos Ajustes Solicitados</h4>

                            {/* Mostrar último comentário de revisão */}
                            {solicitacao.comentarios.length > 0 && (
                                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3 mb-4">
                                    <p className="text-sm font-medium text-yellow-800">Ajustes solicitados:</p>
                                    <p className="text-sm text-yellow-700">
                                        {solicitacao.comentarios[solicitacao.comentarios.length - 1].texto}
                                    </p>
                                </div>
                            )}

                            <div className="mb-4">
                                <label className="block text-sm font-medium mb-2">Sua Resposta</label>
                                <textarea
                                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                    rows="3"
                                    placeholder="Explique os ajustes realizados ou esclareça as dúvidas..."
                                    value={novoComentario}
                                    onChange={(e) => setNovoComentario(e.target.value)}
                                />
                            </div>

                            <div className="mb-4">
                                <label className="block text-sm font-medium mb-2">Anexar Documentos Adicionais</label>
                                <FileUpload
                                    onFileSelect={(file) => {
                                        setNovosDocumentos(prev => [...prev, file]);
                                        addNotificacao('sucesso', `Arquivo ${file.nome} adicionado`);
                                    }}
                                />

                                {novosDocumentos.length > 0 && (
                                    <div className="mt-3 space-y-2">
                                        <p className="text-sm font-medium">Novos documentos a enviar:</p>
                                        {novosDocumentos.map((doc, idx) => (
                                            <div key={idx}
                                                 className="flex items-center justify-between p-2 bg-blue-50 rounded">
                                                <div className="flex items-center gap-2">
                                                    <FileText size={16} className="text-blue-600"/>
                                                    <span className="text-sm">{doc.nome}</span>
                                                </div>
                                                <button
                                                    onClick={() => setNovosDocumentos(prev => prev.filter((_, i) => i !== idx))}
                                                    className="text-red-500 hover:text-red-700"
                                                >
                                                    <Trash2 size={16}/>
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <div className="flex justify-end">
                                <button
                                    onClick={handleResponderRevisao}
                                    disabled={enviandoResposta || (!novoComentario && novosDocumentos.length === 0)}
                                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                >
                                    <Send size={20}/>
                                    {enviandoResposta ? 'Enviando...' : 'Reenviar para Análise'}
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        );
    };

    const Notificacao = ({tipo, mensagem, onClose}) => {
        useEffect(() => {
            const timer = setTimeout(onClose, 5000);
            return () => clearTimeout(timer);
        }, [onClose]);

        const estilos = {
            sucesso: 'bg-green-100 text-green-800 border-green-200',
            erro: 'bg-red-100 text-red-800 border-red-200',
            info: 'bg-blue-100 text-blue-800 border-blue-200',
            aviso: 'bg-yellow-100 text-yellow-800 border-yellow-200'
        };

        return (
            <div className={`fixed top-4 right-4 p-4 rounded-lg border shadow-lg z-50 ${estilos[tipo]} max-w-md`}>
                <div className="flex items-center justify-between">
                    <p className="flex-1">{mensagem}</p>
                    <button onClick={onClose} className="ml-4">
                        <X size={16}/>
                    </button>
                </div>
            </div>
        );
    };

    const PaginaFilaEspera = () => {
        // Ordenar por status e data
        const filaOrdenada = [...solicitacoes].sort((a, b) => {
            const statusOrder = {'pendente': 0, 'revisao': 1, 'aprovado': 2, 'rejeitado': 3};
            if (statusOrder[a.status] !== statusOrder[b.status]) {
                return statusOrder[a.status] - statusOrder[b.status];
            }
            return new Date(a.dataEnvio) - new Date(b.dataEnvio);
        });

        const minhasPosicoes = filaOrdenada
            .map((s, idx) => ({...s, posicao: idx + 1}))
            .filter(s => s.matricula === usuario.matricula);

        return (
            <div>
                <h2 className="text-2xl font-bold mb-6">Fila de Espera</h2>

                {/* Minhas posições na fila */}
                {minhasPosicoes.length > 0 && (
                    <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6">
                        <p className="font-semibold text-blue-800 mb-2">Suas Solicitações na Fila</p>
                        {minhasPosicoes.map(s => (
                            <p key={s.id} className="text-sm text-blue-700">
                                • Posição #{s.posicao} - {s.tipo.replace('_', ' ').toUpperCase()} - Status: {s.status}
                            </p>
                        ))}
                    </div>
                )}

                {/* Tabela da fila */}
                <div className="bg-white rounded-lg shadow overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-gray-50 border-b">
                        <tr>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Posição</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Matrícula</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tipo</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Documentos</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Data/Hora</th>
                        </tr>
                        </thead>
                        <tbody className="divide-y">
                        {filaOrdenada.map((sol, idx) => {
                            const isMinha = sol.matricula === usuario.matricula;
                            return (
                                <tr key={sol.id} className={isMinha ? 'bg-blue-50' : ''}>
                                    <td className="px-4 py-3 text-sm">{idx + 1}</td>
                                    <td className="px-4 py-3 text-sm font-mono">
                                        {isMinha ? sol.matricula : mascararMatricula(sol.matricula)}
                                    </td>
                                    <td className="px-4 py-3 text-sm">
                                        {sol.tipo.replace('_', ' ').toUpperCase()}
                                    </td>
                                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                          sol.status === 'pendente' ? 'bg-yellow-100 text-yellow-800' :
                              sol.status === 'aprovado' ? 'bg-green-100 text-green-800' :
                                  sol.status === 'rejeitado' ? 'bg-red-100 text-red-800' :
                                      'bg-orange-100 text-orange-800'
                      }`}>
                        {sol.status.toUpperCase()}
                      </span>
                                    </td>
                                    <td className="px-4 py-3 text-sm">{sol.documentos.length}</td>
                                    <td className="px-4 py-3 text-sm text-gray-600">{sol.dataEnvio}</td>
                                </tr>
                            );
                        })}
                        </tbody>
                    </table>
                </div>

                <div className="mt-4 text-sm text-gray-600">
                    <p>* Matrículas de outros alunos são parcialmente ocultadas para preservar a privacidade.</p>
                    <p>* A fila é ordenada por status (pendente → revisão → aprovado → rejeitado) e data de envio.</p>
                </div>
            </div>
        );
    };

    const PaginaAnalise = () => {
        const [filtroTipo, setFiltroTipo] = useState('todos');
        const [filtroStatus, setFiltroStatus] = useState('pendente');
        const [solicitacaoSelecionada, setSolicitacaoSelecionada] = useState(null);
        const [modalAcaoRapida, setModalAcaoRapida] = useState(null);

        const solicitacoesPendentes = solicitacoes.filter(s => {
            if (filtroTipo !== 'todos' && s.tipo !== filtroTipo) return false;
            if (filtroStatus !== 'todos' && s.status !== filtroStatus) return false;
            return true;
        });

        const handleAcaoRapida = (solicitacao, acao) => {
            if (acao === 'aprovar') {
                setSolicitacoes(prev => prev.map(s =>
                    s.id === solicitacao.id
                        ? {
                            ...s,
                            status: 'aprovado',
                            comentarios: [...s.comentarios, {
                                autor: perfil === 'secretario' ? 'Secretaria' : 'Coordenação',
                                data: new Date().toLocaleString('pt-BR'),
                                texto: 'Aprovado via ação rápida.'
                            }]
                        }
                        : s
                ));
                addNotificacao('sucesso', 'Solicitação aprovada com sucesso');
            } else if (acao === 'rejeitar') {
                setModalAcaoRapida({tipo: 'rejeitar', solicitacao});
            }
        };

        return (
            <div>
                <h2 className="text-2xl font-bold mb-6">Análise de Solicitações</h2>

                {/* Estatísticas rápidas */}
                <div className="grid grid-cols-4 gap-4 mb-6">
                    <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
                        <p className="text-sm text-yellow-600">Pendentes</p>
                        <p className="text-2xl font-bold text-yellow-700">
                            {solicitacoes.filter(s => s.status === 'pendente').length}
                        </p>
                    </div>
                    <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
                        <p className="text-sm text-orange-600">Em Revisão</p>
                        <p className="text-2xl font-bold text-orange-700">
                            {solicitacoes.filter(s => s.status === 'revisao').length}
                        </p>
                    </div>
                    <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                        <p className="text-sm text-green-600">Aprovadas Hoje</p>
                        <p className="text-2xl font-bold text-green-700">
                            {solicitacoes.filter(s =>
                                s.status === 'aprovado' &&
                                s.comentarios.some(c => c.data.includes(new Date().toLocaleDateString('pt-BR')))
                            ).length}
                        </p>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                        <p className="text-sm text-blue-600">Total no Sistema</p>
                        <p className="text-2xl font-bold text-blue-700">{solicitacoes.length}</p>
                    </div>
                </div>

                {/* Filtros */}
                <div className="bg-white rounded-lg shadow p-4 mb-6">
                    <div className="grid grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-2">Tipo de Solicitação</label>
                            <select
                                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                value={filtroTipo}
                                onChange={(e) => setFiltroTipo(e.target.value)}
                            >
                                <option value="todos">Todos os Tipos</option>
                                <option value="equivalencia">Equivalência</option>
                                <option value="horas_complementares">Horas Complementares</option>
                                <option value="estagio">Estágio</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2">Status</label>
                            <select
                                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                value={filtroStatus}
                                onChange={(e) => setFiltroStatus(e.target.value)}
                            >
                                <option value="pendente">Pendente</option>
                                <option value="revisao">Em Revisão</option>
                                <option value="todos">Todos</option>
                                <option value="aprovado">Aprovado</option>
                                <option value="rejeitado">Rejeitado</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2">Ordenar por</label>
                            <select className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500">
                                <option>Mais antigas primeiro</option>
                                <option>Mais recentes primeiro</option>
                                <option>Por prioridade</option>
                                <option>Por tipo</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Cards de solicitações para análise */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {solicitacoesPendentes.map(sol => (
                        <div key={sol.id}
                             className="bg-white rounded-lg shadow hover:shadow-md transition-shadow p-4">
                            <div className="flex justify-between items-start mb-3">
                                <div>
                                    <h4 className="font-semibold">{sol.aluno}</h4>
                                    <p className="text-sm text-gray-600 font-mono">Mat: {sol.matricula}</p>
                                </div>
                                <span className={`px-2 py-1 rounded text-xs font-medium ${
                                    sol.status === 'pendente' ? 'bg-yellow-100 text-yellow-800' :
                                        sol.status === 'revisao' ? 'bg-orange-100 text-orange-800' :
                                            sol.status === 'aprovado' ? 'bg-green-100 text-green-800' :
                                                'bg-red-100 text-red-800'
                                }`}>
                  {sol.status.toUpperCase()}
                </span>
                            </div>

                            <div className="text-sm space-y-1 mb-3">
                                <p><strong>Tipo:</strong> {sol.tipo.replace('_', ' ').toUpperCase()}</p>
                                <p><strong>Data:</strong> {sol.dataEnvio}</p>
                                <p><strong>Documentos:</strong> {sol.documentos.length} arquivo(s)</p>
                                {sol.tipo === 'equivalencia' && (
                                    <p className="text-xs text-gray-600">
                                        {sol.materiaOrigem.codigo} → {sol.materiaDestino.codigo}
                                    </p>
                                )}
                            </div>

                            <div className="flex gap-2">
                                <button
                                    onClick={() => setSolicitacaoSelecionada(sol)}
                                    className="flex-1 px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm transition-colors"
                                >
                                    Analisar Detalhes
                                </button>
                                {sol.status === 'pendente' && perfil === 'coordenador' && (
                                    <>
                                        <button
                                            onClick={() => handleAcaoRapida(sol, 'aprovar')}
                                            className="px-3 py-2 bg-green-600 text-white rounded hover:bg-green-700 text-sm transition-colors"
                                            title="Aprovar Rápido"
                                        >
                                            <Check size={16}/>
                                        </button>
                                        <button
                                            onClick={() => handleAcaoRapida(sol, 'rejeitar')}
                                            className="px-3 py-2 bg-red-600 text-white rounded hover:bg-red-700 text-sm transition-colors"
                                            title="Rejeitar"
                                        >
                                            <X size={16}/>
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {solicitacoesPendentes.length === 0 && (
                    <div className="bg-gray-50 rounded-lg p-8 text-center">
                        <p className="text-gray-500">Nenhuma solicitação encontrada com os filtros selecionados.</p>
                    </div>
                )}

                {/* Modal de detalhes */}
                {solicitacaoSelecionada && (
                    <ModalDetalhesSolicitacao
                        solicitacao={solicitacaoSelecionada}
                        onClose={() => setSolicitacaoSelecionada(null)}
                        perfil={perfil}
                        onUpdateStatus={(id, novoStatus, comentario) => {
                            setSolicitacoes(prev => prev.map(s => {
                                if (s.id === id) {
                                    const updated = {...s, status: novoStatus};
                                    if (comentario) {
                                        updated.comentarios = [...s.comentarios, {
                                            autor: perfil === 'secretario' ? 'Secretaria' : 'Coordenação',
                                            data: new Date().toLocaleString('pt-BR'),
                                            texto: comentario
                                        }];
                                    }
                                    return updated;
                                }
                                return s;
                            }));
                            setSolicitacaoSelecionada(null);
                        }}
                    />
                )}

                {/* Modal de ação rápida (rejeição) */}
                {modalAcaoRapida && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                        <div className="bg-white rounded-lg p-6 w-full max-w-md">
                            <h3 className="text-lg font-bold mb-4">Confirmar Rejeição</h3>
                            <p className="text-sm text-gray-600 mb-4">
                                Para rejeitar uma solicitação, é necessário informar o motivo.
                            </p>
                            <textarea
                                className="w-full p-3 border rounded-lg mb-4"
                                rows="3"
                                placeholder="Informe o motivo da rejeição..."
                                id="motivo-rejeicao"
                            />
                            <div className="flex gap-3 justify-end">
                                <button
                                    onClick={() => setModalAcaoRapida(null)}
                                    className="px-4 py-2 border rounded-lg hover:bg-gray-50"
                                >
                                    Cancelar
                                </button>
                                <button
                                    onClick={() => {
                                        const motivo = document.getElementById('motivo-rejeicao').value;
                                        if (!motivo) {
                                            addNotificacao('erro', 'Informe o motivo da rejeição');
                                            return;
                                        }

                                        setSolicitacoes(prev => prev.map(s =>
                                            s.id === modalAcaoRapida.solicitacao.id
                                                ? {
                                                    ...s,
                                                    status: 'rejeitado',
                                                    comentarios: [...s.comentarios, {
                                                        autor: perfil === 'secretario' ? 'Secretaria' : 'Coordenação',
                                                        data: new Date().toLocaleString('pt-BR'),
                                                        texto: motivo
                                                    }]
                                                }
                                                : s
                                        ));
                                        addNotificacao('sucesso', 'Solicitação rejeitada');
                                        setModalAcaoRapida(null);
                                    }}
                                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                                >
                                    Confirmar Rejeição
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        );
    };

    const PaginaDisciplinas = () => {
        return (
            <div>
                <h2 className="text-2xl font-bold mb-6">Disciplinas do Curso</h2>

                <div className="bg-white rounded-lg shadow overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-gray-50 border-b">
                        <tr>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Código</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nome</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Carga
                                Horária
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Período</th>
                        </tr>
                        </thead>
                        <tbody className="divide-y">
                        {disciplinas.map(disc => (
                            <tr key={disc.codigo} className="hover:bg-gray-50">
                                <td className="px-4 py-3 font-mono text-sm">{disc.codigo}</td>
                                <td className="px-4 py-3">{disc.nome}</td>
                                <td className="px-4 py-3 text-center">{disc.cargaHoraria}h</td>
                                <td className="px-4 py-3 text-center">{disc.periodo}º</td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </div>
        );
    };

    const PaginaEquivalencias = () => {
        const [modoIA, setModoIA] = useState(false);
        const [formEquiv, setFormEquiv] = useState({
            origem: {codigo: '', nome: '', cargaHoraria: '', instituicao: ''},
            destino: {codigo: '', nome: '', cargaHoraria: ''},
            percentualSimilaridade: '',
            justificativa: ''
        });

        const handleSalvarEquivalencia = () => {
            // Validação básica antes de salvar
            if (!formEquiv.origem.codigo || !formEquiv.destino.codigo) {
                alert('Preencha os campos obrigatórios');
                return;
            }

            const novaRegra = {
                ...formEquiv,
                fonte: 'manual',
                dataAprovacao: new Date().toLocaleDateString('pt-BR'),
                aprovador: usuario.nome
            };

            setRegrasEquivalencia(prev => [...prev, novaRegra]);
            // Validação: regra cadastrada com sucesso
            console.log('Equivalência cadastrada manualmente');

            // Limpar formulário
            setFormEquiv({
                origem: {codigo: '', nome: '', cargaHoraria: '', instituicao: ''},
                destino: {codigo: '', nome: '', cargaHoraria: ''},
                percentualSimilaridade: '',
                justificativa: ''
            });
        };

        const handleExecutarIA = () => {
            // Simular execução da IA com análise de ementas
            console.log('Executando análise de IA...');

            // Simular sugestões da IA
            const novasSugestoes = [
                {
                    origem: {
                        codigo: "TI301",
                        nome: "Estruturas de Dados",
                        cargaHoraria: 60,
                        instituicao: "UFRN"
                    },
                    destino: {
                        codigo: "COMP301",
                        nome: "Estruturas de Dados e Algoritmos",
                        cargaHoraria: 60
                    },
                    percentualSimilaridade: 94,
                    justificativa: "Alta similaridade no conteúdo programático. Ambas abordam árvores, grafos e algoritmos de ordenação.",
                    fonte: "ia"
                },
                {
                    origem: {
                        codigo: "MAT201",
                        nome: "Álgebra Linear",
                        cargaHoraria: 60,
                        instituicao: "UFPB"
                    },
                    destino: {
                        codigo: "MAT202",
                        nome: "Álgebra Linear Computacional",
                        cargaHoraria: 60
                    },
                    percentualSimilaridade: 87,
                    justificativa: "Conteúdo compatível com ênfase em aplicações computacionais.",
                    fonte: "ia"
                }
            ];

            setSugestoesIA(novasSugestoes);
            setModoIA(true);
        };

        const handleAprovarSugestaoIA = (sugestao) => {
            const novaRegra = {
                ...sugestao,
                dataAprovacao: new Date().toLocaleDateString('pt-BR'),
                aprovador: usuario.nome
            };

            setRegrasEquivalencia(prev => [...prev, novaRegra]);
            setSugestoesIA(prev => prev.filter(s => s !== sugestao));
            // Validação: sugestão IA aprovada e salva como regra
            console.log('Sugestão IA aprovada:', sugestao.origem.codigo);
        };

        return (
            <div>
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">Cadastro de Equivalências</h2>
                    <button
                        onClick={handleExecutarIA}
                        className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                    >
                        <Brain size={20}/>
                        Executar Análise IA
                    </button>
                </div>

                {/* Sugestões da IA */}
                {modoIA && sugestoesIA.length > 0 && (
                    <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-6">
                        <h3 className="font-semibold mb-3 flex items-center gap-2">
                            <Brain className="text-purple-600"/>
                            Sugestões da IA
                        </h3>
                        <div className="space-y-3">
                            {sugestoesIA.map((sug, idx) => (
                                <div key={idx} className="bg-white rounded p-3 border">
                                    <div className="flex justify-between items-start">
                                        <div className="flex-1">
                                            <p className="font-medium">
                                                {sug.origem.codigo} - {sug.origem.nome} → {sug.destino.codigo} - {sug.destino.nome}
                                            </p>
                                            <p className="text-sm text-gray-600 mt-1">
                                                Similaridade: {sug.percentualSimilaridade}%
                                            </p>
                                            <p className="text-sm mt-1">{sug.justificativa}</p>
                                        </div>
                                        <div className="flex gap-2 ml-4">
                                            <button
                                                onClick={() => handleAprovarSugestaoIA(sug)}
                                                className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700"
                                            >
                                                Aprovar
                                            </button>
                                            <button
                                                onClick={() => setSugestoesIA(prev => prev.filter(s => s !== sug))}
                                                className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700"
                                            >
                                                Rejeitar
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Formulário de Cadastro Manual */}
                <div className="bg-white rounded-lg shadow p-6 mb-6">
                    <h3 className="font-semibold mb-4">Cadastro Manual de Equivalência</h3>

                    <div className="grid grid-cols-2 gap-6">
                        <div>
                            <h4 className="font-medium mb-3">Disciplina de Origem</h4>
                            <input
                                placeholder="Código"
                                className="w-full p-2 border rounded mb-2"
                                value={formEquiv.origem.codigo}
                                onChange={(e) => setFormEquiv(prev => ({
                                    ...prev,
                                    origem: {...prev.origem, codigo: e.target.value}
                                }))}
                            />
                            <input
                                placeholder="Nome da Disciplina"
                                className="w-full p-2 border rounded mb-2"
                                value={formEquiv.origem.nome}
                                onChange={(e) => setFormEquiv(prev => ({
                                    ...prev,
                                    origem: {...prev.origem, nome: e.target.value}
                                }))}
                            />
                            <input
                                placeholder="Carga Horária"
                                type="number"
                                className="w-full p-2 border rounded mb-2"
                                value={formEquiv.origem.cargaHoraria}
                                onChange={(e) => setFormEquiv(prev => ({
                                    ...prev,
                                    origem: {...prev.origem, cargaHoraria: e.target.value}
                                }))}
                            />
                            <input
                                placeholder="Instituição"
                                className="w-full p-2 border rounded"
                                value={formEquiv.origem.instituicao}
                                onChange={(e) => setFormEquiv(prev => ({
                                    ...prev,
                                    origem: {...prev.origem, instituicao: e.target.value}
                                }))}
                            />
                        </div>

                        <div>
                            <h4 className="font-medium mb-3">Disciplina de Destino</h4>
                            <select
                                className="w-full p-2 border rounded mb-2"
                                value={formEquiv.destino.codigo}
                                onChange={(e) => {
                                    const disc = disciplinas.find(d => d.codigo === e.target.value);
                                    setFormEquiv(prev => ({
                                        ...prev,
                                        destino: disc ? {
                                            codigo: disc.codigo,
                                            nome: disc.nome,
                                            cargaHoraria: disc.cargaHoraria
                                        } : prev.destino
                                    }));
                                }}
                            >
                                <option value="">Selecione...</option>
                                {disciplinas.map(disc => (
                                    <option key={disc.codigo} value={disc.codigo}>
                                        {disc.codigo} - {disc.nome}
                                    </option>
                                ))}
                            </select>

                            {formEquiv.destino.nome && (
                                <div className="p-3 bg-gray-50 rounded">
                                    <p className="font-medium">{formEquiv.destino.nome}</p>
                                    <p className="text-sm text-gray-600">Carga
                                        Horária: {formEquiv.destino.cargaHoraria}h</p>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="mt-4">
                        <label className="block text-sm font-medium mb-2">Percentual de Similaridade</label>
                        <input
                            type="number"
                            min="0"
                            max="100"
                            placeholder="90"
                            className="w-32 p-2 border rounded"
                            value={formEquiv.percentualSimilaridade}
                            onChange={(e) => setFormEquiv(prev => ({
                                ...prev,
                                percentualSimilaridade: e.target.value
                            }))}
                        />
                    </div>

                    <div className="mt-4">
                        <label className="block text-sm font-medium mb-2">Justificativa</label>
                        <textarea
                            className="w-full p-2 border rounded"
                            rows="3"
                            placeholder="Descreva a justificativa para esta equivalência..."
                            value={formEquiv.justificativa}
                            onChange={(e) => setFormEquiv(prev => ({
                                ...prev,
                                justificativa: e.target.value
                            }))}
                        />
                    </div>

                    <div className="mt-4 flex justify-end">
                        <button
                            onClick={handleSalvarEquivalencia}
                            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                        >
                            <Save size={20}/>
                            Salvar Equivalência
                        </button>
                    </div>
                </div>

                {/* Lista de Regras Cadastradas */}
                <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="font-semibold mb-4">Regras de Equivalência Ativas</h3>

                    <div className="space-y-3">
                        {regrasEquivalencia.map((regra, idx) => (
                            <div key={idx} className="border rounded p-3">
                                <div className="flex justify-between items-start">
                                    <div className="flex-1">
                                        <p className="font-medium">
                                            {regra.origem.codigo} - {regra.origem.nome} ({regra.origem.instituicao})
                                        </p>
                                        <p className="text-sm text-gray-600">
                                            ↓ Equivale a
                                        </p>
                                        <p className="font-medium">
                                            {regra.destino.codigo} - {regra.destino.nome}
                                        </p>
                                        <div className="mt-2 flex items-center gap-4 text-sm text-gray-600">
                                            <span>Similaridade: {regra.percentualSimilaridade}%</span>
                                            <span>Fonte: {regra.fonte === 'ia' ? 'IA' : 'Manual'}</span>
                                            <span>Aprovado em: {regra.dataAprovacao}</span>
                                        </div>
                                    </div>
                                    <button className="text-red-500 hover:text-red-700">
                                        <Trash2 size={18}/>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        );
    };

    const PaginaConfiguracoes = () => {
        const [nomeTemp, setNomeTemp] = useState(usuario.nome);
        const [matriculaTemp, setMatriculaTemp] = useState(usuario.matricula);

        const handleSalvar = () => {
            setUsuario({nome: nomeTemp, matricula: matriculaTemp});
            alert('Configurações salvas com sucesso!');
        };

        return (
            <div>
                <h2 className="text-2xl font-bold mb-6">Configurações</h2>

                <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="font-semibold mb-4">Perfil do Sistema</h3>

                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-2">Selecione o Perfil</label>
                        <select
                            className="w-full p-2 border rounded-lg"
                            value={perfil}
                            onChange={(e) => setPerfil(e.target.value)}
                        >
                            <option value="aluno">Aluno</option>
                            <option value="secretario">Secretário</option>
                            <option value="coordenador">Coordenador</option>
                        </select>
                        <p className="text-sm text-gray-600 mt-2">
                            O perfil define as permissões e funcionalidades disponíveis no sistema.
                        </p>
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-2">Nome</label>
                        <input
                            type="text"
                            className="w-full p-2 border rounded-lg"
                            value={nomeTemp}
                            onChange={(e) => setNomeTemp(e.target.value)}
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-2">Matrícula</label>
                        <input
                            type="text"
                            className="w-full p-2 border rounded-lg"
                            value={matriculaTemp}
                            onChange={(e) => setMatriculaTemp(e.target.value)}
                        />
                    </div>

                    <button
                        onClick={handleSalvar}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                        Salvar Configurações
                    </button>
                </div>

                {/* Informações sobre permissões */}
                <div className="mt-6 bg-white rounded-lg shadow p-6">
                    <h3 className="font-semibold mb-4">Permissões por Perfil</h3>

                    <div className="space-y-4">
                        <div>
                            <h4 className="font-medium text-blue-600">Aluno</h4>
                            <ul className="text-sm text-gray-600 ml-4 mt-1 list-disc">
                                <li>Registrar solicitações de aproveitamento</li>
                                <li>Visualizar suas próprias solicitações</li>
                                <li>Responder solicitações de ajuste</li>
                                <li>Visualizar fila de espera (com matrículas mascaradas)</li>
                                <li>Consultar disciplinas do curso</li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-medium text-green-600">Secretário</h4>
                            <ul className="text-sm text-gray-600 ml-4 mt-1 list-disc">
                                <li>Visualizar todas as solicitações</li>
                                <li>Analisar solicitações (aprovar/reprovar/solicitar ajustes)</li>
                                <li>Filtrar e buscar solicitações</li>
                                <li>Adicionar comentários nas solicitações</li>
                                <li>Consultar disciplinas do curso</li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-medium text-purple-600">Coordenador</h4>
                            <ul className="text-sm text-gray-600 ml-4 mt-1 list-disc">
                                <li>Todas as permissões do Secretário</li>
                                <li>Cadastrar equivalências manualmente</li>
                                <li>Executar análise de IA para sugestões de equivalências</li>
                                <li>Aprovar ou rejeitar sugestões da IA</li>
                                <li>Gerenciar regras de equivalência ativas</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    // Renderização principal
    const renderPagina = () => {
        switch (paginaAtual) {
            case 'inicio':
                return <PaginaInicio/>;
            case 'minhas-solicitacoes':
                return <PaginaSolicitacoes/>;
            case 'fila-espera':
                return perfil === 'aluno' ? <PaginaFilaEspera/> : <PaginaInicio/>;
            case 'analise':
                return (perfil === 'secretario' || perfil === 'coordenador') ? <PaginaAnalise/> : <PaginaInicio/>;
            case 'disciplinas':
                return <PaginaDisciplinas/>;
            case 'equivalencias':
                return perfil === 'coordenador' ? <PaginaEquivalencias/> : <PaginaInicio/>;
            case 'configuracoes':
                return <PaginaConfiguracoes/>;
            case 'regulamentos':
                return <PaginaRegulamentos/>;
            default:
                return <PaginaInicio/>;
        }
    };

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Sistema de Notificações */}
            {notificacoes.map(notif => (
                <Notificacao
                    key={notif.id}
                    tipo={notif.tipo}
                    mensagem={notif.mensagem}
                    onClose={() => removeNotificacao(notif.id)}
                />
            ))}

            <Sidebar/>

            {/* Conteúdo Principal - ajustado para acompanhar o tamanho da sidebar */}
            <div className={`${sidebarExpandida ? 'ml-64' : 'ml-16'} transition-all duration-300`}>
                {/* Header */}
                <header className="bg-white shadow-sm border-b">
                    <div className="px-6 py-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <h1 className="text-xl font-semibold">
                                    Sistema de Aproveitamento Acadêmico (SAA) - BES/UFRN
                                </h1>
                                <p className="text-sm text-gray-600">
                                    Bem-vindo(a), {usuario.nome} - Perfil: <span
                                    className="font-medium capitalize">{perfil}</span>
                                </p>
                            </div>
                            <div className="flex items-center gap-4">
                <span className="text-sm text-gray-500">
                  {new Date().toLocaleDateString('pt-BR', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                  })}
                </span>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Área de Conteúdo */}
                <main className="p-6">
                    {renderPagina()}
                </main>
            </div>
        </div>
    );
};

export default App;