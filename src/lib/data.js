export const data = {
  "categorias": [
    {
      "titulo": "Acompañamiento",
      "imagemURL": "/imagens/categorias/acompanhamento.png",
      "descricao": "Opciones como puré de papas, papas el horno, ensaladas mixtas, arroz pilaf y verduras grilladas.",
      "path": "/receitas/acompanhamento",
      "fullImagemURL": "/imagens/receitas/acompanhamentos.webp",
    },
    {
      "titulo": "Bebidas",
      "imagemURL": "/imagens/categorias/bebidas.png",
      "descricao": "Clásicos como el mate, tereré, clericó y licuados de frutas frescas.",
      "path": "/receitas/bebidas",
      "fullImagemURL": "/imagens/receitas/bebidas.webp",
    },
    {
      "titulo": "Carnes",
      "imagemURL": "/imagens/categorias/carnes.png",
      "descricao": "Delicias como asado, churrasco, vacío, entraña, bondiola y matambre a la pizza.",
      "path": "/receitas/carnes",
      "fullImagemURL": "/imagens/receitas/carnes.webp",
    },
    {
      "titulo": "Entradas",
      "imagemURL": "/imagens/categorias/entradas.png",
      "descricao": "Picadas y aperitivos tradicionales como provoleta, empanadas, croquetas, bruschettas y fiambre variados.",
      "path": "/receitas/entradas",
      "fullImagemURL": "/imagens/receitas/entradas.webp",
    },
    {
      "titulo": "Galletas y Dulces",
      "imagemURL": "/imagens/categorias/doces.png",
      "descricao": "Postres típicos como alfajores, facturas, churros, pasta frolla y tortas.",
      "path": "/receitas/doces",
      "fullImagemURL": "/imagens/receitas/doces.webp",
    },
    {
      "titulo": "Panes y Empanadas",
      "imagemURL": "/imagens/categorias/empanadas.png",
      "descricao": "Una sección dedicada a panes caseros como pan de campo, chipá, medialunas y empanadas de carne, pollo o queso.",
      "path": "/receitas/empanadas",
      "fullImagemURL": "/imagens/receitas/panesyempanadas.webp",
    },
    {
      "titulo": "Platos Principales",
      "imagemURL": "/imagens/categorias/pratos_principais.png",
      "descricao": "Favoritos como milanesa, locro, guiso de lentejas, carbonada y cazuela de mariscos.",
      "path": "/receitas/pratosprincipais",
      "fullImagemURL": "/imagens/receitas/pratos_principais.webp",
    },
    {
      "titulo": "Salsas y Aderezos",
      "imagemURL": "/imagens/categorias/molhos.png",
      "descricao": "Chimichurri, salsa criolla, alioli, mayonesa casera y vinagretas aromáticas.",
      "path": "/receitas/molhos",
      "fullImagemURL": "/imagens/receitas/molhos.webp",
    },
    {
      "titulo": "Vegetariano",
      "imagemURL": "/imagens/categorias/vegetariano.png",
      "descricao": "Platos como empanadas de humita, milanesas de berenjena, guiso de quinoa, tartas de verduras y ensaladas frescas.",
      "path": "/receitas/vegetariano",
      "fullImagemURL": "/imagens/receitas/vegetarianos.webp",
    }
  ],
  "receitas": [
    {
      "id": 1,
      "nome": "Locro Criollo",
      "categoria": {
        "titulo": "Platos Principales",
        "imagemURL": "/imagens/categorias/pratos_principais.png",
        "descricao": "Favoritos como milanesa, locro, guiso de lentejas, carbonada y cazuela de mariscos.",
        "path": "/receitas/pratosprincipais",
        "fullImagemURL": "/imagens/receitas/pratos_principais.webp",
      },
      "descricao": "Un guiso tradicional argentino a base de maíz blanco, zapallo y carne, perfecto para días fríos.",
      "ingredientes": [
        { "ingrediente": { "id": 1, "nome": "Maíz blanco", "imagemURL": "/imagens/ingredientes/maiz_blanco.jpeg", "path": "/ingrediente/maz_blanco216086" }, "quantidade": 1, "medicao": "taza" },
        { "ingrediente": { "id": 2, "nome": "Zapallo", "imagemURL": "/imagens/ingredientes/zapallo.jpeg", "path": "/ingrediente/zapallo574348" }, "quantidade": 500, "medicao": "gramo" },
        { "ingrediente": { "id": 3, "nome": "Carne de cerdo", "imagemURL": "/imagens/ingredientes/carne_de_cerdo.jpeg", "path": "/ingrediente/carne_de_cerdo639480" }, "quantidade": 300, "medicao": "gramo" },
        { "ingrediente": { "id": 4, "nome": "Chorizo", "imagemURL": "/imagens/ingredientes/chorizo.jpg", "path": "/ingrediente/chorizo560526" }, "quantidade": 2, "medicao": "unidad" },
        { "ingrediente": { "id": 5, "nome": "Cebolla", "imagemURL": "/imagens/ingredientes/cebolla.webp", "path": "/ingrediente/cebolla856410" }, "quantidade": 1, "medicao": "unidad" }
      ],
      "imagensURL": ["/imagens/receitas/locro-criollo.webp"],
      "tempoDePreparacao": "02:00:00",
      "passos": [
        "Dejar el maíz en remojo durante 12 horas.",
        "Cortar el zapallo y la carne en trozos pequeños.",
        "En una olla grande, cocinar el maíz y el zapallo con agua.",
        "Añadir la carne, el chorizo y la cebolla picada.",
        "Cocinar a fuego lento hasta que los ingredientes estén tiernos."
      ],
      "path": "/receita/locro_criollo",
      "substituicoes": [
        "Puedes sustituir el maíz blanco por maíz amarillo.",
        "El zapallo puede ser reemplazado por calabaza.",
        "La carne de cerdo puede ser sustituida por carne de res."
      ],
      "conselhos": [
        "Es recomendable dejar reposar el locro durante una hora después de cocinar para intensificar los sabores.",
        "Si deseas un sabor más profundo, agrega un toque de comino o pimentón ahumado al final de la cocción."
      ],
      "visaoGeral": "El locro criollo es un plato tradicional de Argentina que tiene sus raíces en las comidas indígenas de la región andina. A lo largo de los siglos, este guiso fue evolucionando con influencias de la gastronomía española y europea. Es un plato reconfortante que se prepara especialmente en días fríos, y se asocia a celebraciones como el 25 de mayo, cuando se conmemora la Revolución de Mayo. El locro, a base de maíz, zapallo y carne, es un ejemplo de la cocina tradicional argentina, simbolizando la unión de los ingredientes locales en una receta simple pero sabrosa.",
      "porcoes": 6,
      "videoId": '',
    },
    {
      "id": 2,
      "nome": "Empanadas",
      "categoria": {
        "titulo": "Panes y Empanadas",
        "imagemURL": "/imagens/categorias/empanadas.png",
        "descricao": "Una sección dedicada a panes caseros como pan de campo, chipá, medialunas y empanadas de carne, pollo o queso.",
        "path": "/receitas/empanadas",
        "fullImagemURL": "/imagens/receitas/panesyempanadas.webp",
      },
      "descricao": "Empanadas argentinas clásicas con relleno de carne y condimentos tradicionales.",
      "ingredientes": [
        { "ingrediente": { "id": 6, "nome": "Carne molida", "imagemURL": "/imagens/ingredientes/carne_molida.jpeg", "path": "/ingrediente/carne_molida167778" }, "quantidade": 500, "medicao": "gramo" },
        { "ingrediente": { "id": 5, "nome": "Cebolla", "imagemURL": "/imagens/ingredientes/cebolla.webp", "path": "/ingrediente/cebolla856410" }, "quantidade": 2, "medicao": "unidad" },
        { "ingrediente": { "id": 7, "nome": "Aceitunas verdes", "imagemURL": "/imagens/ingredientes/aceituna.jpeg", "path": "/ingrediente/aceitunas_verdes574358" }, "quantidade": 100, "medicao": "gramo" },
        { "ingrediente": { "id": 8, "nome": "Tapas para empanadas", "imagemURL": "/imagens/ingredientes/tapas_para_empanadas.jpeg", "path": "/ingrediente/tapas_para_empanadas309469" }, "quantidade": 12, "medicao": "unidad" },
        { "ingrediente": { "id": 9, "nome": "Comino", "imagemURL": "/imagens/ingredientes/comino.jpeg", "path": "/ingrediente/comino195860" }, "quantidade": 1, "medicao": "cucharadita" }
      ],
      "imagensURL": ["/imagens/receitas/empanadas.webp"],
      "tempoDePreparacao": "01:00:00",
      "passos": [
        "Cortar la cebolla en cubos pequeños y saltear en aceite.",
        "Añadir la carne molida y cocinar hasta que esté dorada.",
        "Agregar las aceitunas picadas y el comino, mezclar bien.",
        "Rellenar las tapas para empanadas con la mezcla de carne.",
        "Cerrar las empanadas y hornear a 180°C durante 20 minutos."
      ],
      "path": "/receita/empanadas",
      "substituicoes": [
        "Puedes sustituir la carne molida por carne de pollo o de cerdo.",
        "Las aceitunas verdes pueden ser reemplazadas por aceitunas negras.",
        "Si no tienes tapas para empanadas, puedes usar masa para pizza."
      ],
      "conselhos": [
        "Deja reposar las empanadas unos minutos después de hornearlas, esto mejora su sabor.",
        "Puedes acompañarlas con una salsa picante o chimichurri para un toque extra de sabor."
      ],
      "visaoGeral": "Las empanadas argentinas son un emblema de la gastronomía nacional y tienen una historia que se remonta a la época colonial. Se cree que las empanadas fueron traídas por los españoles, aunque los pueblos originarios ya preparaban alimentos similares. Con el tiempo, las empanadas se adaptaron a las diversas regiones del país, incorporando ingredientes autóctonos y variando en los rellenos. En Argentina, las empanadas son una comida versátil, consumida tanto en celebraciones como en comidas diarias, y son conocidas por su sabroso relleno de carne, pollo, queso, entre otros.",
      "porcoes": 12,
      "videoId": '',
    },
    {
      "id": 3,
      "nome": "Parrilla",
      "categoria": {
        "titulo": "Carnes",
        "imagemURL": "/imagens/categorias/carnes.png",
        "descricao": "Delicias como asado, churrasco, vacío, entraña, bondiola y matambre a la pizza.",
        "path": "/receitas/carnes",
        "fullImagemURL": "/imagens/receitas/carnes.webp",
      },
      "descricao": "Una selección de cortes de carne asados a la perfección en la parrilla.",
      "ingredientes": [
        { "ingrediente": { "id": 10, "nome": "Costilla de res", "imagemURL": "/imagens/ingredientes/costilla_de_res.jpeg", "path": "/ingrediente/costilla_de_res810825" }, "quantidade": 1, "medicao": "kg" },
        { "ingrediente": { "id": 4, "nome": "Chorizo", "imagemURL": "/imagens/ingredientes/chorizo.jpg", "path": "/ingrediente/chorizo560526" }, "quantidade": 4, "medicao": "unidad" },
        { "ingrediente": { "id": 11, "nome": "Morcilla", "imagemURL": "/imagens/ingredientes/morcilla.webp", "path": "/ingrediente/morcilla968482" }, "quantidade": 2, "medicao": "unidad" },
        { "ingrediente": { "id": 12, "nome": "Sal gruesa", "imagemURL": "/imagens/ingredientes/sal_gruesa.jpeg", "path": "/ingrediente/sal_gruesa776192" }, "quantidade": 2, "medicao": "cucharada" }
      ],
      "imagensURL": ["/imagens/receitas/parrila.webp"],
      "tempoDePreparacao": "01:30:00",
      "passos": [
        "Preparar el fuego en la parrilla hasta obtener brasas.",
        "Sazonar los cortes de carne con sal gruesa.",
        "Colocar la carne, el chorizo y la morcilla en la parrilla.",
        "Asar a fuego lento, dando vuelta los cortes hasta el término deseado.",
        "Servir acompañado de chimichurri."
      ],
      "path": "/receita/parrila",
      "substituicoes": [
        "Puedes sustituir la costilla de res por vacío o entraña.",
        "El chorizo puede ser reemplazado por salchichones o morcilla.",
        "Si prefieres, puedes sazonar con pimienta negra además de sal gruesa."
      ],
      "conselhos": [
        "Es recomendable no mover la carne con frecuencia mientras se asa para que conserve sus jugos.",
        "Si te gusta un sabor más ahumado, puedes agregar madera de quebracho o roble a las brasas."
      ],
      "visaoGeral": "La parrilla argentina es una tradición culinaria que se remonta a los primeros pobladores del país. El asado, como es conocido, tiene sus raíces en la cultura gaucha, los trabajadores rurales que comenzaron a cocinar carne en grandes fogatas durante las jornadas de trabajo. A lo largo del tiempo, la parrilla se ha convertido en una de las formas más representativas de la cocina argentina, conocida por sus cortes de carne de alta calidad, cocidos a la perfección sobre brasas. Es una verdadera celebración de la carne, que no solo se disfruta en reuniones familiares, sino también en encuentros sociales.",
      "porcoes": 8,
      "videoId": '',
    },
    {
      "id": 4,
      "nome": "Alfajor Saludable",
      "categoria": {
        "titulo": "Galletas y Dulces",
        "imagemURL": "/imagens/categorias/doces.png",
        "descricao": "Postres típicos como alfajores, facturas, churros, pasta frolla y tortas.",
        "path": "/receitas/doces",
        "fullImagemURL": "/imagens/receitas/doces.webp",
      },
      "descricao": "El alfajor argentino tiene una historia que se remonta a siglos atrás, con raíces probablemente en la tradición musulmana que llevó dulces similares a la Península Ibérica. Durante la colonización de América Latina, los españoles introdujeron el alfajor en la región, donde se popularizó y adaptó a los ingredientes locales. En el caso de Argentina, el alfajor fue perfeccionado con sabores y técnicas únicas, especialmente en la región de Córdoba, donde se convirtió en un símbolo de la cultura culinaria del país. Hoy en día, es un dulce icónico de Argentina, tradicionalmente hecho con dos galletas suaves rellenas de dulce de leche y cubiertas con chocolate o azúcar glas. Es un verdadero tesoro de la gastronomía argentina, consumido en diversas ocasiones, desde festividades tradicionales hasta como un sabroso tentempié.",
      "ingredientes": [
        { "ingrediente": { "id": 17, "nome": "Harina de avena", "imagemURL": "/imagens/ingredientes/farinha-aveia.webp", "path": "/ingrediente/farinha_aveia9012391" }, "quantidade": 1, "medicao": "taza" },
        { "ingrediente": { "id": 15, "nome": "Harina de arroz", "imagemURL": "/imagens/ingredientes/farinha-arroz.webp", "path": "/ingrediente/harina_arroz" }, "quantidade": 0.5, "medicao": "taza" },
        { "ingrediente": { "id": 13, "nome": "Cacao en polvo 100%", "imagemURL": "/imagens/ingredientes/cacao-en-polvo-100.jpg", "path": "/ingrediente/cacao_en_polvo" }, "quantidade": 3, "medicao": "cucharada" },
        { "ingrediente": { "id": 18, "nome": "Miel", "imagemURL": "/imagens/ingredientes/mel.jpg", "path": "/ingrediente/miel912031" }, "quantidade": 0.25, "medicao": "taza" },
        { "ingrediente": { "id": 14, "nome": "Huevo", "imagemURL": "/imagens/ingredientes/huevos.jpeg", "path": "/ingrediente/huevo19201" }, "quantidade": 2, "medicao": "unidade" },
        { "ingrediente": { "id": 16, "nome": "Esencia de vainilla", "imagemURL": "/imagens/ingredientes/esencia-vainilla.png", "path": "/ingrediente/esencia_vainilla91029" }, "quantidade": 1, "medicao": "cucharadita" },
        { "ingrediente": { "id": 19, "nome": "Polvo de hornear", "imagemURL": "/imagens/ingredientes/polvo-de-hornear.jpeg", "path": "/ingrediente/polvo_de_hornear190239120" }, "quantidade": 1, "medicao": "cucharadita" },
        { "ingrediente": { "id": 21, "nome": "Dulce de leche fit", "imagemURL": "/imagens/ingredientes/dulce-de-leche-fit.jpeg", "path": "/ingrediente/dulce_de_leche_fit" }, "quantidade": 120, "medicao": "gramo" },
        { "ingrediente": { "id": 20, "nome": "Tablete de choco 70%", "imagemURL": "/imagens/ingredientes/tablete70.webp", "path": "/ingrediente/tablete70" }, "quantidade": 100, "medicao": "gramo" }
      ],
      "passos": [
        "Mezcla la harina de avena, la harina de arroz, el cacao en polvo y el polvo de hornear en un bol grande. En un recipiente separado, bate el huevo, añade la miel y la esencia de vainilla, mezclando bien. Agrega los ingredientes líquidos a la mezcla de harinas y mezcla hasta obtener una masa homogénea. Si la masa está muy seca, añade un poco de agua para ajustarla. Refrigera la masa por 20 minutos.",
        "Precalienta el horno a 180°C. Usa un cortador o un vaso pequeño para cortar los círculos de masa y colócalos en una bandeja de horno forrada con papel manteca o engrasada. Hornea por 8 a 10 minutos o hasta que los bordes estén ligeramente dorados. Deja que las galletas se enfríen completamente.",
        "Coloca una porción del dulce de leche fit sobre una galleta y cubre con otra, presionando ligeramente para que queden unidas. Repite este proceso hasta montar todos los alfajores.",
        "Derrite el chocolate 70% cacao en baño maría o en el microondas en intervalos de 30 segundos, revolviendo cada vez para evitar que se queme. Sumerge cada alfajor en el chocolate derretido y colócalos en una rejilla o en una hoja de papel manteca para que se enfríen y se endurezcan.",
        "Deja que el chocolate se solidifique completamente antes de guardar los alfajores en un recipiente hermético o de servir."
      ],
      "imagensURL": [
        "/imagens/paginaprincipal/alfajor.webp",
        "/imagens/receitas/informacaonutricional.png",
        "/imagens/receitas/folder-1-portugues.webp",
        "/imagens/receitas/folder-2-portugues.webp",
        "/imagens/receitas/folder-1-espanhol.webp",
        "/imagens/receitas/folder-2-espanhol.webp",
      ],
      "tempoDePreparacao": "01:00:00",
      "path": "/receita/alfajor_saludable",
      "substituicoes": [
        "Sustituye el dulce de leche por mermelada, si lo prefieres.",
        "Para un relleno diferente e igualmente saludable, puedes usar pasta de maní o almendras mezcladas con endulzante.",
        "El chocolate puede ser blanco o amargo, según tu preferencia.",
      ],
      "conselhos": [
        "Utiliza un dulce de leche de alta calidad para asegurar el sabor auténtico.",
        "Deja reposar los alfajores antes de servirlos para que queden más tiernos.",
        "Prueba añadir coco rallado en los bordes para un toque especial.",
      ],
      "visaoGeral": "El alfajor argentino tiene una historia que se remonta a siglos atrás, con raíces probablemente en la tradición musulmana que llevó dulces similares a la Península Ibérica. Durante la colonización de América Latina, los españoles introdujeron el alfajor en la región, donde se popularizó y adaptó a los ingredientes locales. En el caso de Argentina, el alfajor fue perfeccionado con sabores y técnicas únicas, especialmente en la región de Córdoba, donde se convirtió en un símbolo de la cultura culinaria del país. Hoy en día, es un dulce icónico de Argentina, tradicionalmente hecho con dos galletas suaves rellenas de dulce de leche y cubiertas con chocolate o azúcar glas. Es un verdadero tesoro de la gastronomía argentina, consumido en diversas ocasiones, desde festividades tradicionales hasta como un sabroso tentempié.",
      "porcoes": 12,
      "videoId": 'ldw_YCjtMfo',
    },
    {
      "id": 5,
      "nome": "Milanesa a la Napolitana",
      "categoria": {
        "titulo": "Platos Principales",
        "imagemURL": "/imagens/categorias/pratos_principais.png",
        "descricao": "Favoritos como milanesa, locro, guiso de lentejas, carbonada y cazuela de mariscos.",
        "path": "/receitas/pratosprincipais",
        "fullImagemURL": "/imagens/receitas/pratos_principais.webp",
      },
      "descricao": "Un clásico porteño irresistible: tierna milanesa de ternera cubierta con salsa de tomate casera, jamón cocido y queso derretido gratinado.",
      "ingredientes": [
        { "ingrediente": { "id": 10, "nome": "Costilla de res", "imagemURL": "/imagens/ingredientes/costilla_de_res.jpeg", "path": "/ingrediente/costilla_de_res810825" }, "quantidade": 800, "medicao": "gramo" },
        { "ingrediente": { "id": 14, "nome": "Huevo", "imagemURL": "/imagens/ingredientes/huevos.jpeg", "path": "/ingrediente/huevo19201" }, "quantidade": 3, "medicao": "unidad" },
        { "ingrediente": { "id": 22, "nome": "Pan rallado", "imagemURL": "/imagens/ingredientes/farinha-aveia.webp", "path": "/ingrediente/pan_rallado" }, "quantidade": 300, "medicao": "gramo" },
        { "ingrediente": { "id": 23, "nome": "Queso mozzarella", "imagemURL": "https://images.unsplash.com/photo-1589881133595-a3c085cb731d?auto=format&fit=crop&w=400&q=80", "path": "/ingrediente/queso_mozzarella" }, "quantidade": 250, "medicao": "gramo" },
        { "ingrediente": { "id": 24, "nome": "Salsa de tomate", "imagemURL": "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=400&q=80", "path": "/ingrediente/salsa_tomate" }, "quantidade": 200, "medicao": "gramo" },
        { "ingrediente": { "id": 25, "nome": "Jamón cocido", "imagemURL": "https://images.unsplash.com/photo-1524438418049-ab2acb7aa48f?auto=format&fit=crop&w=400&q=80", "path": "/ingrediente/jamon_cocido" }, "quantidade": 150, "medicao": "gramo" }
      ],
      "imagensURL": [
        "https://images.unsplash.com/photo-1599921841143-819065a55cc6?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80"
      ],
      "tempoDePreparacao": "00:45:00",
      "passos": [
        "Limpiar los bifes de carne vacuna (nalga, bola de lomo o peceto) retirando grasas visibles.",
        "Batir los huevos con ajo picado, perejil fresco, sal y pimienta.",
        "Pasar cada bife por la mezcla de huevo y luego rebozar con pan rallado presionando firmemente.",
        "Freír en aceite caliente o dorar al horno hasta obtener un rebozado crocante y dorado.",
        "Disponer las milanesas en una asadera, cubrir con una capa de salsa de tomate espesa, fetas de jamón cocido y abundante queso mozzarella.",
        "Llevar a horno fuerte para gratinar hasta que el queso burbujee con un toque de orégano."
      ],
      "path": "/receita/milanesa_napolitana",
      "substituicoes": [
        "Puedes prepararla con pechuga de pollo (suprema napolitana) o con rodajas gruesas de berenjena para una alternativa vegetariana.",
        "Sustituye la mozzarella por queso provolone o cuartirolo cremoso."
      ],
      "conselhos": [
        "Para lograr un crocante superior, realiza un doble rebozado pasando la carne por huevo y pan rallado dos veces.",
        "Acompaña siempre con una clásica porción de papas fritas a caballo o puré mixto."
      ],
      "visaoGeral": "A pesar de su nombre que evoca a Italia, la milanesa a la napolitana es 100% una creación argentina. Nació en la década de 1940 en el restaurante 'Nápoli' de Buenos Aires, frente al Luna Park, cuando el chef cubrió una milanesa tostada de más con tomate, jamón y queso para salvarla, creando uno de los platos más queridos de la identidad nacional.",
      "porcoes": 4,
      "videoId": '',
    },
    {
      "id": 6,
      "nome": "Chimichurri Tradicional",
      "categoria": {
        "titulo": "Salsas y Aderezos",
        "imagemURL": "/imagens/categorias/molhos.png",
        "descricao": "Chimichurri, salsa criolla, alioli, mayonesa casera y vinagretas aromáticas.",
        "path": "/receitas/molhos",
        "fullImagemURL": "/imagens/receitas/molhos.webp",
      },
      "descricao": "La salsa madre del asado argentino: perejil, ajo, ají molido, orégano y el balance perfecto entre vinagre y aceite de oliva.",
      "ingredientes": [
        { "ingrediente": { "id": 26, "nome": "Perejil fresco", "imagemURL": "https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?auto=format&fit=crop&w=400&q=80", "path": "/ingrediente/perejil" }, "quantidade": 1, "medicao": "taza" },
        { "ingrediente": { "id": 27, "nome": "Ajo fresco", "imagemURL": "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=400&q=80", "path": "/ingrediente/ajo" }, "quantidade": 4, "medicao": "unidad" },
        { "ingrediente": { "id": 28, "nome": "Orégano seco", "imagemURL": "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=400&q=80", "path": "/ingrediente/oregano" }, "quantidade": 2, "medicao": "cucharada" },
        { "ingrediente": { "id": 29, "nome": "Ají molido", "imagemURL": "https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=400&q=80", "path": "/ingrediente/aji_molido" }, "quantidade": 1, "medicao": "cucharada" },
        { "ingrediente": { "id": 30, "nome": "Aceite de oliva", "imagemURL": "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=400&q=80", "path": "/ingrediente/aceite_oliva" }, "quantidade": 0.5, "medicao": "taza" },
        { "ingrediente": { "id": 31, "nome": "Vinagre de vino", "imagemURL": "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=400&q=80", "path": "/ingrediente/vinagre" }, "quantidade": 0.25, "medicao": "taza" }
      ],
      "imagensURL": [
        "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1200&q=80"
      ],
      "tempoDePreparacao": "00:15:00",
      "passos": [
        "Picar muy finamente el perejil fresco y los dientes de ajo pelados.",
        "En un frasco de vidrio limpio, hidratar el orégano seco y el ají molido con dos cucharadas de agua tibia durante 5 minutos.",
        "Agregar el perejil y el ajo picados al frasco con las especias hidratadas.",
        "Incorporar el vinagre de vino tinto o blanco y una cucharadita de sal gruesa.",
        "Completar con el aceite de oliva, cerrar bien el frasco y agitar vigorosamente.",
        "Dejar reposar en heladera mínimo 24 horas antes de degustar con carnes o empanadas."
      ],
      "path": "/receita/chimichurri_tradicional",
      "substituicoes": [
        "Puedes usar aceite de girasol para un sabor más neutro que no opaque las hierbas.",
        "Agrega un toque de pimentón ahumado para notas más cálidas."
      ],
      "conselhos": [
        "Hidratar previamente las hierbas secas en un chorrito de agua tibia despierta todos sus aceites esenciales.",
        "Se conserva durante semanas en un frasco esterilizado refrigerado."
      ],
      "visaoGeral": "El chimichurri es el aderezo por excelencia de las mesas argentinas. Aunque existen tantas recetas como asadores en el país, el respeto por las proporciones entre acidez, hierbas aromáticas y picor del ají molido pampeano es lo que lo convierte en un acompañamiento legendario.",
      "porcoes": 10,
      "videoId": '',
    },
    {
      "id": 7,
      "nome": "Dulce de Leche Artesanal",
      "categoria": {
        "titulo": "Galletas y Dulces",
        "imagemURL": "/imagens/categorias/doces.png",
        "descricao": "Postres típicos como alfajores, facturas, churros, pasta frolla y tortas.",
        "path": "/receitas/doces",
        "fullImagemURL": "/imagens/receitas/doces.webp",
      },
      "descricao": "El tesoro dulce de Argentina: leche entera cocinada pacientemente con azúcar y vainilla hasta lograr ese color caramelo brillante.",
      "ingredientes": [
        { "ingrediente": { "id": 32, "nome": "Leche entera", "imagemURL": "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=400&q=80", "path": "/ingrediente/leche_entera" }, "quantidade": 1, "medicao": "litro" },
        { "ingrediente": { "id": 33, "nome": "Azúcar", "imagemURL": "https://images.unsplash.com/photo-1587735243615-c03f25aaff15?auto=format&fit=crop&w=400&q=80", "path": "/ingrediente/azucar" }, "quantidade": 250, "medicao": "gramo" },
        { "ingrediente": { "id": 16, "nome": "Esencia de vainilla", "imagemURL": "/imagens/ingredientes/esencia-vainilla.png", "path": "/ingrediente/esencia_vainilla91029" }, "quantidade": 1, "medicao": "cucharadita" },
        { "ingrediente": { "id": 34, "nome": "Bicarbonato de sodio", "imagemURL": "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=400&q=80", "path": "/ingrediente/bicarbonato" }, "quantidade": 0.5, "medicao": "cucharadita" }
      ],
      "imagensURL": [
        "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=1200&q=80"
      ],
      "tempoDePreparacao": "01:45:00",
      "passos": [
        "En una cacerola de fondo grueso, colocar la leche con el azúcar a fuego medio hasta disolver.",
        "Agregar el bicarbonato de sodio (que aportará el color caramelo característico y evitará que la leche se corte).",
        "Bajar el fuego a mínimo y cocinar revolviendo con cuchara de madera continuamente para evitar que se pegue en la base.",
        "Colocar unas bolitas de vidrio o canicas limpias en el fondo para ayudar al movimiento continuo de la leche.",
        "Cuando tome consistencia cremosa y color tostado intenso (unos 60-90 minutos), retirar del fuego y agregar la vainilla.",
        "Enfriar en un baño maría inverso con agua helada batiendo durante 10 minutos para lograr brillo sedoso."
      ],
      "path": "/receita/dulce_de_leche_artesanal",
      "substituicoes": [
        "Puedes usar leche vegetal de coco o almendras combinada con azúcar de mascabo.",
        "Para lograr punto repostero consistente, extender la cocción 15 minutos adicionales."
      ],
      "conselhos": [
        "Para saber si está en su punto justo, coloca una gota en un plato frío: si no se desparrama, ¡está listo!",
        "Rellena tus alfajores o unta en tostadas con queso crema para una merienda perfecta."
      ],
      "visaoGeral": "Declarado Patrimonio Cultural Alimentario y Gastronómico de Argentina, el dulce de leche cuenta con leyendas que sitúan su creación accidental en 1829 en Cañuelas. Es el corazón de las facturas, los alfajores, los helados y el postre Balcarce en todo el territorio argentino.",
      "porcoes": 8,
      "videoId": 'ldw_YCjtMfo',
    }
  ],
  "ingredientes": [
    {
      "id": 1,
      "nome": "Maíz blanco",
      "imagemURL": "/imagens/ingredientes/maiz_blanco.jpeg",
      "path": "/ingrediente/maz_blanco216086"
    },
    {
      "id": 2,
      "nome": "Zapallo",
      "imagemURL": "/imagens/ingredientes/zapallo.jpeg",
      "path": "/ingrediente/zapallo574348"
    },
    {
      "id": 3,
      "nome": "Carne de cerdo",
      "imagemURL": "/imagens/ingredientes/carne_de_cerdo.jpeg",
      "path": "/ingrediente/carne_de_cerdo639480"
    },
    {
      "id": 4,
      "nome": "Chorizo",
      "imagemURL": "/imagens/ingredientes/chorizo.jpg",
      "path": "/ingrediente/chorizo560526"
    },
    {
      "id": 5,
      "nome": "Cebolla",
      "imagemURL": "/imagens/ingredientes/cebolla.webp",
      "path": "/ingrediente/cebolla856410"
    },
    {
      "id": 6,
      "nome": "Carne molida",
      "imagemURL": "/imagens/ingredientes/carne_molida.jpeg",
      "path": "/ingrediente/carne_molida167778"
    },
    {
      "id": 7,
      "nome": "Aceitunas verdes",
      "imagemURL": "/imagens/ingredientes/aceituna.jpeg",
      "path": "/ingrediente/aceitunas_verdes574358"
    },
    {
      "id": 8,
      "nome": "Tapas para empanadas",
      "imagemURL": "/imagens/ingredientes/tapas_para_empanadas.jpeg",
      "path": "/ingrediente/tapas_para_empanadas309469"
    },
    {
      "id": 9,
      "nome": "Comino",
      "imagemURL": "/imagens/ingredientes/comino.jpeg",
      "path": "/ingrediente/comino195860"
    },
    {
      "id": 10,
      "nome": "Costilla de res",
      "imagemURL": "/imagens/ingredientes/costilla_de_res.jpeg",
      "path": "/ingrediente/costilla_de_res810825"
    },
    {
      "id": 11,
      "nome": "Morcilla",
      "imagemURL": "/imagens/ingredientes/morcilla.webp",
      "path": "/ingrediente/morcilla968482"
    },
    {
      "id": 12,
      "nome": "Sal gruesa",
      "imagemURL": "/imagens/ingredientes/sal_gruesa.jpeg",
      "path": "/ingrediente/sal_gruesa776192"
    },
    {
      "id": 13,
      "nome": "Cacao en polvo 100%",
      "imagemURL": "/imagens/ingredientes/cacao-en-polvo-100.jpg",
      "path": "/ingrediente/cacao_en_polvo",
    },
    {
      "id": 14,
      "nome": "Huevo",
      "imagemURL": "/imagens/ingredientes/huevos.jpeg",
      "path": "/ingrediente/huevo19201",
    },
    {
      "id": 15,
      "nome": "Harina de arroz",
      "imagemURL": "/imagens/ingredientes/farinha-arroz.webp",
      "path": "/ingrediente/harina_arroz",
    },
    {
      "id": 16,
      "nome": "Esencia de vainilla",
      "imagemURL": "/imagens/ingredientes/esencia-vainilla.png",
      "path": "/ingrediente/esencia_vainilla91029",
    },
    {
      "id": 17,
      "nome": "Harina de avena",
      "imagemURL": "/imagens/ingredientes/farinha-aveia.webp",
      "path": "/ingrediente/farinha_aveia9012391",
    },
    {
      "id": 18,
      "nome": "Miel",
      "imagemURL": "/imagens/ingredientes/mel.jpg",
      "path": "/ingrediente/miel912031",
    },
    {
      "id": 19,
      "nome": "Polvo de hornear",
      "imagemURL": "/imagens/ingredientes/polvo-de-hornear.jpeg",
      "path": "/ingrediente/polvo_de_hornear190239120",
    },
    {
      "id": 20,
      "nome": "Tablete de choco 70%",
      "imagemURL": "/imagens/ingredientes/tablete70.webp",
      "path": "/ingrediente/tablete70",
    },
    {
      "id": 21,
      "nome": "Dulce de leche fit",
      "imagemURL": "/imagens/ingredientes/dulce-de-leche-fit.jpeg",
      "path": "/ingrediente/dulce_de_leche_fit",
    },
    {
      "id": 22,
      "nome": "Pan rallado",
      "imagemURL": "/imagens/ingredientes/farinha-aveia.webp",
      "path": "/ingrediente/pan_rallado",
    },
    {
      "id": 23,
      "nome": "Queso mozzarella",
      "imagemURL": "https://images.unsplash.com/photo-1589881133595-a3c085cb731d?auto=format&fit=crop&w=400&q=80",
      "path": "/ingrediente/queso_mozzarella",
    },
    {
      "id": 24,
      "nome": "Salsa de tomate",
      "imagemURL": "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=400&q=80",
      "path": "/ingrediente/salsa_tomate",
    },
    {
      "id": 25,
      "nome": "Jamón cocido",
      "imagemURL": "https://images.unsplash.com/photo-1524438418049-ab2acb7aa48f?auto=format&fit=crop&w=400&q=80",
      "path": "/ingrediente/jamon_cocido",
    },
    {
      "id": 26,
      "nome": "Perejil fresco",
      "imagemURL": "https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?auto=format&fit=crop&w=400&q=80",
      "path": "/ingrediente/perejil",
    },
    {
      "id": 27,
      "nome": "Ajo fresco",
      "imagemURL": "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=400&q=80",
      "path": "/ingrediente/ajo",
    },
    {
      "id": 28,
      "nome": "Orégano seco",
      "imagemURL": "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=400&q=80",
      "path": "/ingrediente/oregano",
    },
    {
      "id": 29,
      "nome": "Ají molido",
      "imagemURL": "https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=400&q=80",
      "path": "/ingrediente/aji_molido",
    },
    {
      "id": 30,
      "nome": "Aceite de oliva",
      "imagemURL": "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=400&q=80",
      "path": "/ingrediente/aceite_oliva",
    },
    {
      "id": 31,
      "nome": "Vinagre de vino",
      "imagemURL": "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=400&q=80",
      "path": "/ingrediente/vinagre",
    },
    {
      "id": 32,
      "nome": "Leche entera",
      "imagemURL": "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=400&q=80",
      "path": "/ingrediente/leche_entera",
    },
    {
      "id": 33,
      "nome": "Azúcar",
      "imagemURL": "https://images.unsplash.com/photo-1587735243615-c03f25aaff15?auto=format&fit=crop&w=400&q=80",
      "path": "/ingrediente/azucar",
    },
    {
      "id": 34,
      "nome": "Bicarbonato de sodio",
      "imagemURL": "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=400&q=80",
      "path": "/ingrediente/bicarbonato",
    }
  ]
}