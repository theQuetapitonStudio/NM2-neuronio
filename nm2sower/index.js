class NSOWER {
	constructor(peso, labia) {
		this.peso = peso
		this.labia = labia
		this.ali = 5000

		this.acertos = Array.from({ length: 25 }, () => [0])
		this.erros = Array.from({ length: 25 }, () => [0])
	}

	calcular() {
		return this.peso - this.labia * 0.5
	}

	processar(grupos, propriedade, fator) {
		for (const grupo of grupos) {
			for (const valor of grupo) {
				if (Number.isFinite(valor)) {
					this[propriedade] += valor * fator
				}
			}
		}
	}

	processarAcertos() {
		this.processar(this.acertos, "peso", -0.00005)
	}

	processarErros() {
		this.processar(this.erros, "labia", 0.00005)
	}

	guardar(grupos, valor) {
		for (const grupo of grupos) {
			if (grupo.length < this.ali) {
				grupo.push(valor)
				return
			}
		}
	}

	guardarAcerto(valor) {
		this.guardar(this.acertos, valor)
	}

	guardarErro(valor) {
		this.guardar(this.erros, valor)
	}

	think(alvo) {
		this.processarAcertos()
		this.processarErros()

		let calc = this.calcular() * 0.05

		if (!Number.isFinite(calc)) {
			console.log("SOWER EXPLODIU:", {
				peso: this.peso,
				labia: this.labia,
				calc
			})
			return
		}

		const erro = alvo - calc
		const p1 = calc * -0.001
		const p2 = calc * 0.0005
		const p3 = erro * 0.005

		if (Math.abs(calc - alvo) < 0.001) {
			this.guardarAcerto(calc)

			this.peso -= p1
			this.labia += p2

			return true
		}

		this.guardarErro(calc)

		this.peso += p3
		this.labia += p3

		return false
	}
}

let n = new NSOWER(1.23,1.23)
let conteudo = ""

for (let y=0;y<50;y++) {
	for (let x=0;x<100;x++) {
		const value = 0.005+((x*0.005)-(y*0.01))
		if (n.think(value)) {conteudo+=" "}
		else {conteudo+="$"}
	}
	conteudo+="\n"
}

console.log(conteudo)
