/* ==========================================================================
   PORTFÓLIO — fotos dos vestidos infantis.
   --------------------------------------------------------------------------
   Para adicionar um vestido novo:
     1. Coloque a foto original na pasta  fotos-originais/
     2. Rode no terminal:  npm run fotos
        (gera  public/portfolio/NOME.webp  e  NOME-thumb.webp  otimizados)
     3. Acrescente um item abaixo com o mesmo NOME.

   `destaque: true` deixa a foto maior na galeria.
   `recorte: true` indica foto com fundo removido (ganha fundo rosado).
   A ordem da lista é a ordem da galeria.
   ========================================================================== */

export const trabalhos = [
  { arquivo: 'vestido2', titulo: 'Vestido floral com barrado rosê', destaque: true, recorte: true },
  { arquivo: 'vestido1', titulo: 'Vestido branco com laço de cetim', recorte: true },
  { arquivo: 'vestido5', titulo: 'Vestido com estampa de rosas', recorte: true },
  { arquivo: 'vestido4', titulo: 'Vestido delicado com borboletas', recorte: true },
  { arquivo: 'vestido3', titulo: 'Vestido floral em tons de pêssego', destaque: true, recorte: true },
  { arquivo: 'vestido7', titulo: 'Vestido xadrez em tons pastel', recorte: true },
  { arquivo: 'vestido6', titulo: 'Vestido azul com flores', recorte: true },
  { arquivo: 'macacao', titulo: 'Macacão infantil floral', recorte: true },
]
