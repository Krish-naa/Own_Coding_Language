📌 Overview

This project implements a basic custom programming language using JavaScript. It demonstrates core compiler concepts including lexical analysis (lexer), parsing, AST generation, and code generation. The language supports variable declarations, arithmetic expressions, and print statements.

🧩 Features

Custom lexer to tokenize input source code

Parser to convert tokens into an Abstract Syntax Tree (AST)

Code generator to translate AST into executable C-style code

Supports:

Variable declaration using ye

Printing values using bol

Integer values and arithmetic operations (+ - * /)

Simple compiler pipeline: Lexer → Parser → Code Generator

🛠 Components

Lexer: Breaks input code into tokens (keywords, identifiers, numbers, operators)

Parser: Converts tokens into an AST representation

Code Generator: Generates executable code from the AST

Compiler: Runs the full pipeline from source code to output

Runner: Executes generated code dynamically
