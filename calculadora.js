
const calculaAportes = (aporteMensal, taxaJuros, prazo) =>{
    let totalInvestido = 0;
    let valorFinal = 0;
    valorFinal = aporteMensal * (((1+taxaJuros)**prazo-1)/taxaJuros)

    totalInvestido = aporteMensal * prazo;

    divResultado.innerText = valorFinal.toLocaleString("pt-br", {style:"currency", currency: "BRL"});
    divTotalInvestido.innerText = totalInvestido.toLocaleString("pt-br", {style:"currency", currency: "BRL"});
    divResultadosJuros.innerText = (valorFinal - totalInvestido).toLocaleString("pt-br", {style:"currency", currency: "BRL"});
}

const calculaValorInicial = (aportesMensais, taxaJuros, prazo, valorInicio) =>{

    let valorFinal = 0;
    const resultadoAportes = aportesMensais * (((1+taxaJuros)**prazo-1)/taxaJuros);
    let resultadoAportado = valorInicio*(1+taxaJuros)**prazo;

    const investido = (aportesMensais * prazo) + valorInicio;

    valorFinal = resultadoAportado + resultadoAportes;
    
    divResultado.innerText = valorFinal.toLocaleString("pt-br", {style:"currency", currency: "BRL"});
    divResultadosJuros.innerText = (valorFinal - investido).toLocaleString("pt-br", {style:"currency", currency: "BRL"});
    divTotalInvestido.innerText = investido.toLocaleString("pt-br", {style:"currency", currency: "BRL"});
}

const aportesValorInicial = (valorInicio, baseDecimal, taxaJuros, prazo) => {
    let valorFinal = 0;
    let totalJuros = 0;

    if(prazo > 12){
        valorFinal = valorInicio*(1+baseDecimal)**prazo;
    } else {
        valorFinal = valorInicio*(1+taxaJuros)**prazo;
    }
    
    totalJuros = valorFinal - valorInicio

    divResultadosJuros.innerText = totalJuros.toLocaleString("pt-br", {style:"currency", currency: "BRL"});;
    divResultado.innerText = valorFinal.toLocaleString("pt-br", {style:"currency", currency: "BRL"});;
    divTotalInvestido.innerText = valorInicio.toLocaleString("pt-br", {style:"currency", currency: "BRL"});;
}

const exibeOpcoes = (condicao, campo1) => {

    if(condicao === false){
        campo1.className = "oculto"
    } else if (condicao === true) {
        campo1.className = "exibir"
       // campo2.className = "exibir"
    }
}

const frm = document.querySelector("form");
const botaoDescobrir = document.getElementById("btDescTaxa");

//DIVS EXIBIR RESULTADOS
const divResultadosJuros = document.getElementById("exResultadoJuros")
const divResultado = document.getElementById("exResultado");
const divTotalInvestido = document.getElementById("exResultadoInvestido")
const todosResultados = document.getElementById("exibirResultados")

//BOTÕES: JUROS
const caixa = document.getElementById("caixaJuros");
const optMes = document.getElementById("optMes");
const optAno = document.getElementById("optAno");
const tempoIndicador = document.getElementById("tempoNome");

let Juros_Mensal = false;
let Juros_Anual = false;


tempoIndicador.addEventListener("click", () =>{
    if(tempoIndicador.className === "exibir"){
        optAno.className = "exibir";
        optMes.className = "exibir";
        tempoIndicador.className = "oculto"
    }
})

optAno.addEventListener("click", () =>{
    exibeOpcoes(Juros_Anual, optMes);
    Juros_Anual === false ? Juros_Anual = true : Juros_Anual = false
})

optMes.addEventListener("click", () =>{
    exibeOpcoes(Juros_Mensal, optAno);
    Juros_Mensal === false ? Juros_Mensal = true : Juros_Mensal = false
})


//BOTÕES: TEMPOS
const caixaTempo = document.getElementById("caixaTempo2");
const optTempoMes = document.getElementById("optTempoMes");
const optAnoTempo = document.getElementById("optTempoAno");
const tempoTempo = document.getElementById("tempoOptNome");

let PrazoAnual = false;
let PrazoMensal = false;

tempoTempo.addEventListener("click", () =>{

    if(tempoTempo.className === "exibir"){
        optTempoMes.className = "exibir";
        optAnoTempo.className = "exibir";
        tempoTempo.className = "oculto";
    }
})

optAnoTempo.addEventListener("click", () =>{
    exibeOpcoes(PrazoAnual, optTempoMes);
    PrazoAnual === false ? PrazoAnual = true : PrazoAnual = false
})

optTempoMes.addEventListener("click", () =>{
    exibeOpcoes(PrazoMensal, optTempoAno);
    PrazoMensal === false ? PrazoMensal = true : PrazoMensal = false
})

frm.addEventListener("submit", (e) =>{
    e.preventDefault();

    if(PrazoAnual === false && PrazoMensal === false){
        alert("Alternando Para Bases Anuais Automaticamente. Prazo Não selecionado")
        PrazoAnual = true;
    } 
        
    if(Juros_Mensal === false && Juros_Anual === false) Juros_Anual = true;
   
    const valorInicial = Number(document.getElementById("valorInicio").value)
    const aporteM = Number(document.getElementById("aporteMensal").value)
    const taxaJuros = Number(document.getElementById("taxaJuros").value)
    const tempo = Number(document.getElementById("tempo").value) 

    const baseCalcJuros = taxaJuros/100; // A taxa é em decimal
    let tempoMarcado = tempo;
    let taxa = 0;

    PrazoAnual === true ? tempoMarcado = tempo * 12 : tempoMarcado = tempo;
    Juros_Anual === true ? taxa = (1 + baseCalcJuros)**0.08333333 - 1 : taxa = taxaJuros;

    //SEM APORTES MENSAIS
    if(valorInicial > 0 && aporteM === 0){
        aportesValorInicial(valorInicial, baseCalcJuros, taxa, tempoMarcado)
    } 
    //COM APORTES MENSAIS
    if(aporteM > 0 && valorInicial === 0){
        calculaAportes(aporteM, taxa, tempoMarcado)
    }
    //APORTE E VALOR INICIAL
    if(aporteM > 0 && valorInicial > 0){
        calculaValorInicial(aporteM, taxa, tempoMarcado, valorInicial)
    }

    todosResultados.className = "exibir"
    PrazoAnual = false;
    Juros_Anual = false;
    PrazoMensal = false;
    Juros_Mensal = false;

})

btDescTaxa.addEventListener("click", () =>{
    const taxaAnual = Number(document.getElementById("inserirTaxaAnual").value) / 100
    const res = document.getElementById("resultadoTaxa")

    const taxa = ((1 + taxaAnual)**0.08333 - 1) * 100
    
    res.innerText = `Sua Taxa Mensal É: ${taxa.toFixed(4)}`

})