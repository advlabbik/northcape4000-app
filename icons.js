// Icona per ogni card della sezione Info (id card → simbolo nello sprite).
window.ICONS = {
  canali:'mail', whatsapp:'megaphone',
  documenti:'id-card', certificato:'stethoscope', whip:'satellite', tracce:'route', meccanico:'bike',
  regole:'shield', gates:'stamp',
  ferry:'ship', paesi:'globe', sicurezza:'hard-hat', nord:'mountain', meteoist:'cloud-sun-rain',
  arrivocape:'flag', finisher:'medal',
  rientroinfo:'house',
  emergenze:'siren', dovedormire:'bed-double'
};
function icon(name, size){
  size = size || 18;
  return `<svg width="${size}" height="${size}"><use href="icons/sprite.svg#i-${name}"/></svg>`;
}
