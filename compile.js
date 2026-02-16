function lexer(input) {
    const toekns = [];
    let cursor = 0;

    while(cursor<input.length) {
        let char = input[cursor];

        //skip the whotespace
        if (/\s/.test(char)) {
            cursor++;
            continue;
        }
        // as we get words we will keep it in word
        if(/\a-zA-Z]/.test(char)) {
            let word = '';
            while (/[a-zA-Z0-9]/.test(char)) {
                word += char;
                char = input[++cursor];
            }

        //declaring declared values
        if (word === 'ye' || word === 'bol') {
            tokens.push ({ type: 'keywprd', value: word});
        }
        else {
            tokens.push({ type: 'identifier', value: word})
        }

        continue;
        }

        if (/[0-9]/.test(char)) {
            let num = '';
            while (/[0-9]/.test(char)) {
                num += char;
                char = input[++cursor];
            }
            //change the number to integer and store it in num
            tokens.push({ type: 'number', value: parseInt(num)});
            continue;
        }

        // Tokanize operator and equals sign
        if(/[\+\-\*\/=]/.test(char)) {
            tokens.push({type: 'operator', value: char});
            cursor++;
            continue;
        }
    }
    return tokens;
}

function parser(tokens) {
    const ast = {
        type: 'Program',
        body: []
    };

    while (tokens.length>0) {
        let token = tokens.shift();

        if(token.type === 'keywprd' && token.value === 'ye'){
            let declaration = {
                type: 'Declaration',
                name: tokens.shift().value,
                value: null
            };
            //check for assignment
            if(tokens[0].type === 'operator' && tokens[0].value === '=') {
                tokens.shift(); //consume '='
                //Parse the expression
                let expression ='';
                while(tokens.length >0 && tokens[0].type !== 'keyword') {
                    expression += tokens.shift().value;
                }
                declaration.value = expression.trim();
            }

            ast.body.push(declaration);
        }
        if(token.type === 'keyword' && token.value === 'bol') { 
            ast.body.push({
                type: 'Print',
                expression: tokens.shift().value

            });
        }
    }
    return ast
}
//code tokanized after putting in lexar then we got tokens, from tokens we made AST
// In COde generation we used C++  we cna use any language here
function codeGen(node) {
    switch (node.type) {
        case 'Program': return node.body.map(codeGen).join('\n');
        case 'Declaration': return 'int ${node.name} = ${node.value};'
        case 'Print': return 'printf(${node.expression})'
    }
}



function compiler(input) {
    const tokens = lexer(input);
    const ast = parser(tokens)
    const executableCode = codeGen(ast)
    return executableCode
}
function runner(input){
    eval(input)
}

const code = `
ye x = 10
ye y = 20

ye sum = x + y
bol sum
`

const exec = compiler( code)
console.log(exec)