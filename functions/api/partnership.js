const MAX_REQUEST_BYTES = 28 * 1024 * 1024;
const MAX_FILE_BYTES = 5 * 1024 * 1024;
const MAX_DISCORD_FILE_BYTES = 8 * 1024 * 1024;
const MAX_DISCORD_TOTAL_BYTES = 20 * 1024 * 1024;
const MAX_FILES = 10;
const ALLOWED_EXT = /\.(pdf|png|jpe?g|svg)$/i;
const PROFILE_LABELS = {
  association: 'Association déclarée', collectif: 'Collectif informel', entreprise: 'Entreprise',
  independant: 'Professionnel indépendant', fondation: 'Fondation / fonds de dotation',
  ecole: 'Établissement d’enseignement', collectivite: 'Collectivité / institution publique',
  syndicat_cse: 'Syndicat / mutuelle / CSE', media: 'Média / communication', autre: 'Autre structure'
};
const LABELS = {
  orgName:'Dénomination officielle',orgUse:'Nom d’usage / sigle',createdYear:'Année de création',activity:'Objet / activité',
  rna:'N° RNA',tribunalRegistry:'Registre du tribunal',joDate:'Publication JOAFE',assocSiret:'SIREN / SIRET',members:'Membres / adhérents',
  volunteers:'Bénévoles actifs',hasEmployees:'Emploie des salariés',employeesCount:'Salariés (ETP)',taxStatus:'Statut fiscal',approvals:'Agréments',
  hosted:'Structure porteuse',hostName:'Nom de la structure porteuse',hostId:'Identifiant structure porteuse',registrationPlan:'Projet de déclaration',
  legalForm:'Forme juridique',siret:'SIRET',ape:'Code APE / NAF',vat:'N° TVA intracommunautaire',employeesRange:'Effectif',rse:'Démarche RSE',
  legalStatus:'Statut juridique',profession:'Profession',professionalId:'Identifiant professionnel',foundationType:'Type de fondation',foundationId:'Référence juridique',
  permanentCount:'Salariés / permanents',hostFoundation:'Fondation abritante',schoolLevel:'Niveau d’établissement',schoolStatus:'Statut',uai:'Code UAI / RNE',
  learners:'Élèves / étudiants',teachingStaff:'Personnels éducatifs',phare:'Programme pHARe',entityType:'Type d’entité',department:'Service porteur',
  territory:'Territoire / usagers',unionType:'Nature de la structure',unionId:'SIRET / RNA',representedCount:'Salariés représentés / adhérents',
  mediaType:'Nature du média',mediaLegal:'Statut légal',mediaId:'Identifiant légal',audience:'Audience estimée',otherType:'Type de structure',
  affiliated:'Affiliation / rattachement',parentName:'Structure mère / réseau',parentLink:'Nature du lien',parentId:'Identifiant structure mère',localSigning:'Autonomie de signature',
  address:'Adresse du siège',localAddress:'Adresse antenne 92',websiteUrl:'Site internet',repTitle:'Civilité',repLast:'Nom représentant légal',repFirst:'Prénom représentant légal',
  repRole:'Fonction représentant légal',repEmail:'Email représentant légal',repPhone:'Téléphone représentant légal',differentContact:'Contact opérationnel différent',
  opLast:'Nom contact opérationnel',opFirst:'Prénom contact opérationnel',opRole:'Fonction contact opérationnel',opEmail:'Email contact opérationnel',opPhone:'Téléphone contact opérationnel',
  adminLast:'Contact administratif (nom)',adminFirst:'Contact administratif (prénom)',adminEmail:'Contact administratif (email)',adminPhone:'Contact administratif (téléphone)',dpoEmail:'Email DPO / RGPD',
  partnerships:'Types de partenariat',topics:'Thématiques',communes:'Communes du 92',amount:'Montant envisagé',frequency:'Fréquence',fundUse:'Affectation des fonds',fundProject:'Projet financé',receipt:'Justificatif comptable',
  inKind:'Apports en nature',inKindOther:'Autre apport',inKindDescription:'Détails apport matériel',inKindValue:'Valorisation (€ HT)',venueAddress:'Adresse du lieu',venueCapacity:'Capacité',venuePmr:'Accessibilité PMR',venueErp:'Conformité ERP',
  skills:'Compétences mobilisées',skillsOther:'Autres compétences',volume:'Volume estimé',minors:'Contact avec des mineurs',proposal:'Proposition et motivations',startDate:'Date de démarrage',duration:'Durée',calendarConstraints:'Contraintes calendaires',
  visibility:'Visibilité / contreparties',visibilityOther:'Autre contrepartie',exclusivity:'Exclusivité sectorielle',exclusivityDetails:'Détails exclusivité',discovery:'Origine du contact',discoveryOther:'Autre origine',
  signatureName:'Signataire',signatureRole:'Fonction du signataire',signedAt:'Date de signature',truth:'Exactitude et habilitation',privacy:'Consentement RGPD',publicChecks:'Vérifications administratives',ethics:'Engagement éthique',childSafety:'Protection de l’enfance',referenceConsent:'Mention de référence autorisée',newsConsent:'Actualités acceptées',adult:'Confirmation de majorité',
  social0:'LinkedIn',social1:'Instagram',social2:'TikTok',social3:'Facebook',social4:'X'
};
const PROFILE_KEYS = {
  association:['rna','tribunalRegistry','joDate','assocSiret','members','volunteers','hasEmployees','employeesCount','taxStatus','approvals','approvalsOther','localLaw'],
  collectif:['members','hosted','hostName','hostId','registrationPlan','adult'],
  entreprise:['legalForm','siret','ape','vat','employeesRange','rse'],
  independant:['legalStatus','siret','profession','professionalId'],
  fondation:['foundationType','foundationId','permanentCount','hostFoundation'],
  ecole:['schoolLevel','schoolStatus','uai','learners','teachingStaff','phare'],
  collectivite:['entityType','siret','department','territory'],
  syndicat_cse:['unionType','unionId','representedCount'],
  media:['mediaType','mediaLegal','mediaId','audience'],
  autre:['otherType']
};
const COMMON_KEYS = new Set([
  'orgName','orgUse','createdYear','activity','affiliated','parentName','parentLink','parentId','localSigning','address','localAddress','websiteUrl',
  'repTitle','repLast','repFirst','repRole','repEmail','repPhone','differentContact','opTitle','opLast','opFirst','opRole','opEmail','opPhone',
  'adminLast','adminFirst','adminEmail','adminPhone','dpoEmail','partnerships','topics','territory','communes','amount','frequency','fundUse','fundProject',
  'receipt','inKind','inKindOther','inKindDescription','inKindValue','venueAddress','venueCapacity','venuePmr','venueErp','skills','skillsOther','volume','minors',
  'proposal','startDate','duration','calendarConstraints','visibility','visibilityOther','exclusivity','exclusivityDetails','discovery','discoveryOther',
  'signatureName','signatureRole','signedAt','truth','privacy','publicChecks','ethics','childSafety','referenceConsent','newsConsent',
  'social0','social1','social2','social3','social4'
]);
const GROUPS = [
  ['Identité et structure', ['orgName','orgUse','createdYear','activity','rna','tribunalRegistry','joDate','assocSiret','siret','legalForm','legalStatus','profession','foundationType','foundationId','schoolLevel','schoolStatus','uai','entityType','department','unionType','unionId','mediaType','mediaLegal','mediaId','otherType','members','volunteers','hasEmployees','employeesCount','employeesRange','permanentCount','learners','teachingStaff','representedCount','audience','taxStatus','approvals','rse','phare','hosted','hostName','hostId','registrationPlan','affiliated','parentName','parentLink','parentId','localSigning']],
  ['Coordonnées et gouvernance', ['address','localAddress','websiteUrl','social0','social1','social2','social3','social4','repTitle','repLast','repFirst','repRole','repEmail','repPhone','differentContact','opLast','opFirst','opRole','opEmail','opPhone','adminLast','adminFirst','adminEmail','adminPhone','dpoEmail']],
  ['Partenariat et impact', ['partnerships','topics','territory','communes','visibility','visibilityOther','exclusivity','exclusivityDetails','discovery','discoveryOther']],
  ['Contribution et calendrier', ['amount','frequency','fundUse','fundProject','receipt','inKind','inKindOther','inKindDescription','inKindValue','venueAddress','venueCapacity','venuePmr','venueErp','skills','skillsOther','volume','minors','proposal','startDate','duration','calendarConstraints']],
  ['Signature et engagements', ['signatureName','signatureRole','signedAt','truth','privacy','publicChecks','ethics','childSafety','referenceConsent','newsConsent']]
];
const clean = (value, limit=900) => {
  const str = Array.isArray(value) ? value.join(', ') : String(value ?? '');
  return str.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').slice(0, limit).trim();
};
const json = (body, status=200) => new Response(JSON.stringify(body), { status, headers: { 'content-type':'application/json; charset=utf-8', 'cache-control':'no-store' } });

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get('Origin');
  if (origin && origin !== new URL(request.url).origin) return json({ error:'Origine non autorisée.' }, 403);
  const length = Number(request.headers.get('content-length') || 0);
  if (length > MAX_REQUEST_BYTES) return json({ error:'La demande et ses pièces jointes dépassent la limite autorisée.' }, 413);
  const hook = env.DISCORD_WEBHOOK_URL;
  if (!hook || !/^https:\/\/(?:discord\.com|discordapp\.com)\/api\/webhooks\/[0-9]+\/[A-Za-z0-9_.-]+$/.test(hook)) {
    return json({ error:'Le relais Discord n’est pas configuré.' }, 503);
  }
  let form;
  try { form = await request.formData(); } catch { return json({ error:'Formulaire multipart invalide.' }, 400); }
  const submitted = form.get('submission');
  if (typeof submitted !== 'string' || submitted.length > 100000) return json({ error:'Contenu de formulaire invalide.' }, 400);
  let payload;
  try { payload = JSON.parse(submitted); } catch { return json({ error:'Données de formulaire illisibles.' }, 400); }
  const answers = payload?.answers;
  const profile = payload?.profile;
  if (!answers || typeof answers !== 'object' || !PROFILE_LABELS[profile]) return json({ error:'Profil de structure manquant ou invalide.' }, 400);
  if (form.get('website')) return json({ ok:true }); // honeypot: silently discard bots
  const allow = new Set([...COMMON_KEYS, ...(PROFILE_KEYS[profile] || [])]);
  const safe = {};
  for (const [key, val] of Object.entries(answers)) {
    if (!allow.has(key) || val === null || val === undefined) continue;
    if (typeof val !== 'string' && !Array.isArray(val) && typeof val !== 'number' && typeof val !== 'boolean') continue;
    safe[key] = clean(val, key === 'proposal' || key === 'activity' || key === 'inKindDescription' ? 1800 : 800);
  }
  if (!safe.orgName || !safe.repEmail || !safe.proposal || safe.proposal.length < 50) return json({ error:'Des informations obligatoires sont manquantes.' }, 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(safe.repEmail)) return json({ error:'Adresse email de contact invalide.' }, 400);
  const caseNumber = /^LVC92-PART-\d{4}-\d{4}$/.test(payload.caseNumber || '') ? payload.caseNumber : `LVC92-PART-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random()*9000))}`;
  const files = form.getAll('files').filter(x => x && typeof x === 'object' && typeof x.name === 'string' && x.size > 0);
  if (files.length > MAX_FILES) return json({ error:`Vous pouvez joindre au maximum ${MAX_FILES} fichiers.` }, 400);
  const attachments = [], skipped = [];
  let total = 0;
  for (const file of files) {
    if (!ALLOWED_EXT.test(file.name)) return json({ error:`Type de fichier refusé : ${clean(file.name,120)}.` }, 400);
    if (file.size > MAX_FILE_BYTES) return json({ error:`Le fichier ${clean(file.name,120)} dépasse 5 Mo.` }, 400);
    if (file.size > MAX_DISCORD_FILE_BYTES || total + file.size > MAX_DISCORD_TOTAL_BYTES) {
      skipped.push(`${clean(file.name,100)} (${(file.size/1024/1024).toFixed(2)} Mo)`);
      continue;
    }
    total += file.size;
    attachments.push(file);
  }
  const fields = [];
  for (const [section, keys] of GROUPS) {
    const lines = keys.filter(k => safe[k] !== undefined && safe[k] !== '').map(k => `**${LABELS[k] || k} :** ${clean(safe[k], 220)}`);
    if (section === 'Identité et structure') lines.unshift(`**Profil :** ${PROFILE_LABELS[profile]}`);
    if (lines.length) fields.push({ name:section, value:clean(lines.join('\n'), 1000), inline:false });
  }
  if (skipped.length) fields.push({ name:'Pièces non jointes (limite Discord)', value:clean(skipped.join('\n'), 1000), inline:false });
  fields.push({ name:'Dossier', value:caseNumber, inline:true });
  // Discord embeds support no more than 25 fields and 6000 total embed characters.
  const embed = { title:`Demande de partenariat · ${caseNumber}`.slice(0,256), color:0x3157a4, fields:fields.slice(0,25), timestamp:new Date().toISOString(), footer:{ text:'Portail Les Voix Claires 92' } };
  const discordForm = new FormData();
  const attachmentMeta = attachments.map((file, i) => ({ id:i, filename:clean(file.name,120) }));
  discordForm.append('payload_json', JSON.stringify({ embeds:[embed], allowed_mentions:{ parse:[] }, attachments:attachmentMeta }));
  attachments.forEach((file, i) => discordForm.append(`files[${i}]`, file, clean(file.name,120)));
  try {
    const result = await fetch(hook, { method:'POST', body:discordForm });
    if (!result.ok) {
      const details = (await result.text()).slice(0,500);
      console.error('Discord webhook returned', result.status, details);
      return json({ error:'Discord n’a pas accepté la demande. Réessayez plus tard.' }, 502);
    }
    return json({ ok:true, caseNumber, skippedFiles:skipped });
  } catch (error) {
    console.error('Discord relay failed', error);
    return json({ error:'Le service Discord est momentanément inaccessible.' }, 502);
  }
}
