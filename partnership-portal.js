(() => {
  'use strict';
  const STORE = 'lvc92-partnership-draft-v2';
  const API = '/api/partnership'; // Cloudflare Pages Function; webhook remains server-side.
  const steps = ['Structure','Coordonnées','Projet','Contribution','Documents','Engagements'];
  const profiles = [
    ['association','Association déclarée (Loi 1901 / droit local 1908)'],['collectif','Collectif informel / association de fait'],['entreprise','Entreprise privée'],['independant','Professionnel indépendant / libéral'],['fondation','Fondation / fonds de dotation'],['ecole','Établissement d’enseignement'],['collectivite','Collectivité ou institution publique'],['syndicat_cse','Syndicat, mutuelle ou CSE'],['media','Média / presse / communication'],['autre','Autre organisation']
  ];
  const profileFields = {
    association:[['rna','N° RNA','text',{req:true,placeholder:'W123456789',pattern:'^W[0-9]{9}$',hint:'W suivi de 9 chiffres. Cochez droit local / hors RNA si besoin.'}],['localLaw','Droit local Alsace-Moselle / hors RNA','check'],['tribunalRegistry','N° de registre du tribunal','text',{req:true,when:['localLaw',true]}],['joDate','Date de publication au JOAFE','date'],['assocSiret','SIREN / SIRET','text',{hint:'Optionnel ; notamment si vous employez des salariés ou recevez des subventions.'}],['members','Adhérents / membres cotisants','number',{req:true,min:0}],['volunteers','Bénévoles actifs','number',{req:true,min:0}],['hasEmployees','Votre association emploie-t-elle des salariés ?','radio',{req:true,options:['Oui','Non']}],['employeesCount','Nombre de salariés (ETP)','number',{req:true,min:0,when:['hasEmployees','Oui']}],['taxStatus','Statut fiscal','select',{req:true,options:['Intérêt général','Utilité publique','Non éligible aux reçus fiscaux','En cours de rescrit fiscal']}],['approvals','Agréments détenus','checks',{options:['Éducation nationale','Jeunesse et Éducation Populaire (JEP)','Aide aux victimes - Justice','ESUS','Autre','Aucun']}],['approvalsOther','Précisez l’autre agrément','text',{when:['approvals','Autre']}]],
    collectif:[['members','Nombre de membres actifs','number',{req:true,min:0}],['hosted','Le collectif est-il porté par une autre structure ?','radio',{req:true,options:['Oui','Non']}],['hostName','Nom de la structure porteuse','text',{req:true,when:['hosted','Oui']}],['hostId','N° RNA ou SIRET de la structure porteuse','text',{when:['hosted','Oui']}],['registrationPlan','Projet de déclaration en préfecture','select',{req:true,options:['Oui prochainement','Démarche en cours','Non']}]],
    entreprise:[['legalForm','Forme juridique','select',{req:true,options:['SAS','SASU','SARL','EURL','SA','SNC','SCOP','Autre']}],['siret','Numéro SIRET','text',{req:true,pattern:'^[0-9 ]{14,17}$',hint:'14 chiffres, espaces tolérés.'}],['ape','Code APE / NAF','text'],['vat','N° TVA intracommunautaire','text'],['employeesRange','Effectif salarié','select',{req:true,options:['1 à 9 (TPE)','10 à 49 (PME)','50 à 249 (PME)','250 à 4 999 (ETI)','5 000 et plus (Grand Groupe)']}],['rse','Démarche ou budget RSE dédié ?','radio',{req:true,options:['Oui','Non','En cours de structuration']}]],
    independant:[['legalStatus','Statut juridique','select',{req:true,options:['Micro-entreprise','Entreprise Individuelle (EI)','Profession libérale réglementée','Portage salarial']}],['siret','Numéro SIRET','text',{req:true,pattern:'^[0-9 ]{14,17}$'}],['profession','Profession exercée','text',{req:true,placeholder:'Avocat, psychologue, médiateur, formateur…'}],['professionalId','N° RPPS, ADELI, Barreau, NDA ou certification','text']],
    fondation:[['foundationType','Type de structure','select',{req:true,options:['Fondation d’entreprise','Fonds de dotation','Fondation reconnue d’utilité publique','Fondation abritée']}],['foundationId','N° SIREN ou référence de décret / publication JO','text',{req:true}],['permanentCount','Nombre de salariés / permanents','number',{req:true,min:0}],['hostFoundation','Nom de la fondation abritante','text',{when:['foundationType','Fondation abritée']}]],
    ecole:[['schoolLevel','Niveau d’établissement','select',{req:true,options:['École maternelle-élémentaire','Collège','Lycée général ou professionnel','Université / Grande École','CFA / Centre de formation']}],['schoolStatus','Statut','select',{req:true,options:['Public','Privé sous contrat','Privé hors contrat']}],['uai','Code UAI / RNE','text',{req:true,pattern:'^[0-9]{7}[A-Z]$',placeholder:'0921234A'}],['learners','Nombre d’élèves / étudiants','number',{req:true,min:0}],['teachingStaff','Nombre de personnels éducatifs / enseignants','number',{min:0}],['phare','Programme pHARe (ou équivalent)','select',{options:['Oui','Non','Ne sais pas']}]],
    collectivite:[['entityType','Type d’entité','select',{req:true,options:['Mairie','EPT','Conseil départemental','Région','Administration d’État','Forces de sécurité','Justice','CAF / ARS / Mission Locale']}],['siret','Numéro SIRET','text',{req:true,pattern:'^[0-9 ]{14,17}$'}],['department','Direction ou service porteur','text',{req:true,placeholder:'Jeunesse, prévention, cohésion sociale…'}],['territoryDetail','Territoire / nombre d’usagers concernés','text']],
    syndicat_cse:[['unionType','Nature exacte','select',{req:true,options:['CSE d’entreprise','Syndicat','Mutuelle','Organisme de prévoyance']}],['unionId','Numéro SIRET ou RNA','text',{req:true}],['representedCount','Salariés représentés / adhérents','number',{req:true,min:0}]],
    media:[['mediaType','Nature','select',{req:true,options:['Presse écrite ou locale','Radio-TV','Média en ligne','Agence de communication','Créateur de contenu indépendant']}],['mediaLegal','Statut légal','select',{req:true,options:['Entreprise','Indépendant','Association','Particulier majeur']}],['mediaId','SIRET / RNA si applicable','text'],['audience','Audience / portée estimée','text',{req:true,placeholder:'Abonnés, lecteurs mensuels, vues…'}]],
    autre:[['otherType','Précisez le type d’organisation','text',{req:true}]]
  };
  const partnerTypes = [
    ['finance','Mécénat financier','Don sans contrepartie directe.',p=>!['collectif','collectivite'].includes(p)],['nature','Mécénat en nature','Matériel, locaux ou impressions.',p=>p!=='collectivite'],['competence','Mécénat de compétences','Mise à disposition gratuite de compétences.',p=>['entreprise','fondation','independant','syndicat_cse'].includes(p)],['sponsor','Sponsoring / parrainage','Soutien avec contrepartie de visibilité.',p=>['entreprise','independant','media','syndicat_cse','autre'].includes(p)],['subvention','Subvention publique / convention d’objectifs','',p=>['collectivite','fondation'].includes(p)],['operationnel','Partenariat opérationnel / éducatif','Ateliers, interventions, orientation.',()=>true],['mutualisation','Partenariat associatif / mutualisation','Co-portage, outils ou relais terrain.',p=>['association','collectif','syndicat_cse','fondation'].includes(p)],['collecte','Collecte solidaire / produit-partage / arrondi','',p=>['entreprise','association','collectif','ecole','syndicat_cse','media'].includes(p)],['media','Partenariat média / diffusion','',()=>true]
  ];
  const topics = ['Harcèlement scolaire','Cyberharcèlement','Harcèlement moral ou sexuel au travail','Harcèlement de rue / espace public','Écoute et orientation des victimes','Sensibilisation des familles et encadrants','Prévention par les pairs','Plaidoyer et campagnes grand public','Soutien global aux missions de l’association'];
  const commitments = [
    ['truth','Je certifie l’exactitude des informations fournies et être habilité(e) à soumettre cette demande au nom de la structure.'],
    ['privacy','J’autorise le traitement de mes données par Les Voix Claires 92 pour étudier et suivre cette demande. Les membres habilités y ont accès ; conservation maximale de 3 ans pour une demande non aboutie ou durée légale de la convention. Droits : email-rgpd@lesvoixclaires92.fr.'],
    ['publicChecks','J’autorise la vérification de l’existence légale de la structure sur les registres publics officiels.'],
    ['ethics','Je déclare partager les valeurs de dignité, de lutte contre le harcèlement et les discriminations, de protection des personnes vulnérables et de neutralité de l’association.'],
    ['childSafety','Pour toute action impliquant des mineurs ou des victimes, la structure respectera la confidentialité, les obligations de signalement et les règles d’honorabilité applicables.'],
    ['noCommitment','Je comprends qu’aucun partenariat n’est effectif avant décision du Bureau et signature d’une convention écrite. Je n’utiliserai pas le nom ou le logo de l’association sans accord écrit.']
  ];
  const state = { answers:{}, files:[] };
  let step = 0;
  const form=document.querySelector('#partnership-form'), content=document.querySelector('#step-content');
  const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  try { const saved=JSON.parse(localStorage.getItem(STORE)||'{}'); if(saved && saved.answers) Object.assign(state.answers,saved.answers); } catch {}
  const get=id=>state.answers[id] ?? '';
  const set=(id,v)=>{ if(v===''||v===undefined||Array.isArray(v)&&!v.length) delete state.answers[id]; else state.answers[id]=v; };
  function input(id,label,type='text',opts={}) {
    const req=opts.req?' required':'';
    const star=opts.req?' <span class="required" aria-hidden="true">*</span>':'';
    const hint=opts.hint?`<small class="field-hint">${esc(opts.hint)}</small>`:'';
    const common=`id="${esc(id)}" name="${esc(id)}"`;
    let html='';
    if(type==='select') html=`<select ${common}${req}><option value="">Sélectionner…</option>${(opts.options||[]).map(o=>`<option value="${esc(o)}" ${get(id)===o?'selected':''}>${esc(o)}</option>`).join('')}</select>`;
    else if(type==='checks'||type==='radio') html=`<div class="choice-list" role="${type==='radio'?'radiogroup':'group'}" aria-label="${esc(label)}">${(opts.options||[]).map(o=>{const checked=type==='radio'?get(id)===o:Array.isArray(get(id))&&get(id).includes(o);return `<label class="choice"><input type="${type==='radio'?'radio':'checkbox'}" name="${esc(id)}" value="${esc(o)}" ${checked?'checked':''}${req&&type==='radio'?' required':''}><span>${esc(o)}</span></label>`}).join('')}</div>`;
    else if(type==='check') html=`<label class="choice single-choice"><input type="checkbox" ${common} value="true" ${get(id)?'checked':''}><span>${esc(label)}</span></label>`;
    else if(type==='textarea') html=`<textarea ${common}${req} ${opts.minlength?`minlength="${opts.minlength}"`:''} placeholder="${esc(opts.placeholder||'')}">${esc(get(id))}</textarea>`;
    else html=`<input ${common} type="${type}" value="${esc(get(id))}"${req}${opts.min!==undefined?` min="${opts.min}"`:''}${opts.pattern?` pattern="${esc(opts.pattern)}"`:''}${opts.placeholder?` placeholder="${esc(opts.placeholder)}"`:''}>`;
    const conditional=opts.when?` data-when="${esc(opts.when[0])}" data-equals="${esc(opts.when[1])}" hidden`:'';
    return `<div class="form-field${opts.full?' full':''}" data-id="${esc(id)}"${conditional}><label for="${esc(id)}">${esc(label)}${star}</label>${hint}${html}<span class="field-error" aria-live="polite"></span></div>`;
  }
  function section(title,sub,body){return `<div class="step-heading"><span class="step-kicker">ÉTAPE ${step+1} / 6</span><h2>${title}</h2><p>${sub}</p></div>${body}`;}
  function profileStep(){
    const p=get('profile');
    let body=`<div class="form-grid">${input('profile','Nature de votre structure','select',{req:true,options:profiles.map(x=>`${x[0]}|${x[1]}`)}).replace(/<option value="[^"]+\|([^<]+)<\/option>/g,(_,label)=>{const pair=profiles.find(x=>x[1]===label);return `<option value="${pair?.[0]||''}" ${p===pair?.[0]?'selected':''}>${esc(label)}</option>`})}`;
    body+=input('orgName','Dénomination officielle / raison sociale','text',{req:true});body+=input('orgUse','Nom d’usage, sigle ou nom commercial');
    body+=input('createdYear','Année de création','number',{req:true,min:1800,placeholder:'2020'});body+=input('activity','Objet social ou activité principale','textarea',{req:true,full:true});
    if(p==='collectif') body+=`<div class="form-note warning full">Un collectif non déclaré ne possède pas la personnalité morale. Une convention devra être signée par une personne majeure responsable ou via une structure porteuse.</div>`;
    for(const [id,label,type,opts={}] of (profileFields[p]||[])) body+=input(id,label,type,opts);
    body+=input('affiliated','Votre structure est-elle affiliée, membre, antenne ou filiale d’une autre organisation ?','radio',{req:true,options:['Oui','Non'],full:true});
    if(get('affiliated')==='Oui'){
      body+=input('parentName','Nom de la structure mère / fédération / réseau','text',{req:true});
      body+=input('parentLink','Nature du lien juridique','select',{req:true,options:['Antenne locale sans personnalité juridique propre','Association affiliée juridiquement autonome','Filiale','Franchise','Membre d’un collectif ou réseau']});
      body+=input('parentId','N° RNA ou SIRET de la structure mère');
      body+=input('localSigning','Autonomie pour signer en votre nom propre','radio',{req:true,options:['Oui, nous signons localement','Non, validation du siège obligatoire'],full:true});
    }
    return section('Votre structure','Quelques informations pour adapter les questions à votre organisation.',body+'</div>');
  }
  function contactStep(){
    let body=`<div class="form-grid">${input('address','Adresse complète du siège / domiciliation','textarea',{req:true,full:true,placeholder:'Rue, code postal, ville, pays'})}${input('localAddress','Adresse de l’antenne dans les Hauts-de-Seine (si différente)','textarea',{full:true})}${input('websiteUrl','Site internet officiel','url',{placeholder:'https://…'})}`;
    for(const [id,label] of [['social0','LinkedIn'],['social1','Instagram'],['social2','TikTok'],['social3','Facebook'],['social4','X']]) body+=input(id,`Réseau social · ${label}`,'url',{placeholder:'https://…'});
    const role=get('profile')==='collectif'?'Personne majeure responsable':get('profile')==='ecole'?'Chef(fe) d’établissement':get('profile')==='entreprise'?'Dirigeant(e) / gérant(e)':get('profile')==='association'?'Président(e) / représentant(e) habilité(e)':'Représentant(e) habilité(e)';
    body+=`<div class="form-subhead full"><h3>Représentant légal</h3><p>${role}</p></div>`;
    body+=input('repTitle','Civilité','select',{req:true,options:['Mme','M.','Mx']});body+=input('repLast','Nom','text',{req:true});body+=input('repFirst','Prénom','text',{req:true});body+=input('repRole','Fonction exacte','text',{req:true});body+=input('repEmail','Email professionnel','email',{req:true});body+=input('repPhone','Téléphone','tel',{req:true,placeholder:'+33 6 12 34 56 78'});
    if(get('profile')==='collectif') body+=input('adult','Je certifie être majeur(e) (18 ans révolus)','check',{req:true,full:true});
    body+=input('differentContact','Le contact opérationnel est-il différent ?','radio',{req:true,options:['Oui','Non'],full:true});
    if(get('differentContact')==='Oui'){body+=`<div class="form-subhead full"><h3>Contact opérationnel</h3></div>`;body+=input('opLast','Nom du contact','text',{req:true});body+=input('opFirst','Prénom','text',{req:true});body+=input('opRole','Fonction / service','text',{req:true});body+=input('opEmail','Email','email',{req:true});body+=input('opPhone','Téléphone','tel',{req:true});}
    if(get('profile')!=='collectif') {body+=`<div class="form-subhead full"><h3>Contacts complémentaires <span class="optional">facultatif</span></h3></div>`;body+=input('adminLast','Contact administratif / comptable · Nom');body+=input('adminFirst','Contact administratif / comptable · Prénom');body+=input('adminEmail','Email administratif','email');body+=input('adminPhone','Téléphone administratif','tel');}
    if(!['collectif','independant'].includes(get('profile')))body+=input('dpoEmail','Email du DPO / référent RGPD','email',{full:true});
    return section('Les bons interlocuteurs','Nous ne contacterons que les personnes utiles à l’étude du projet.',body+'</div>');
  }
  function projectStep(){
    const p=get('profile');let options=partnerTypes.filter(x=>x[3](p));
    let body=`<div class="form-grid"><div class="form-field full"><label>Type(s) de partenariat souhaité(s) <span class="required">*</span></label><div class="choice-list">${options.map(([id,label,help])=>`<label class="choice"><input type="checkbox" name="partnerships" value="${id}" ${Array.isArray(get('partnerships'))&&get('partnerships').includes(id)?'checked':''}><span><strong>${esc(label)}</strong>${help?`<small>${esc(help)}</small>`:''}</span></label>`).join('')}</div><span class="field-error"></span></div>`;
    body+=input('topics','Thématiques prioritaires','checks',{req:true,options:topics,full:true});
    body+=input('territory','Territoire d’impact souhaité','checks',{req:true,options:['Hauts-de-Seine (92)','Communes spécifiques du 92','Île-de-France / national (actions numériques)'],full:true});
    if(Array.isArray(get('territory'))&&get('territory').includes('Communes spécifiques du 92'))body+=input('communes','Précisez les communes','text',{req:true,full:true});
    return section('Votre projet commun','Sélectionnez les formes de soutien et les sujets sur lesquels vous souhaitez agir.',body+'</div>');
  }
  function contributionStep(){
    const selected=get('partnerships')||[];const financial=selected.some(x=>['finance','sponsor','subvention','collecte'].includes(x));const natural=selected.includes('nature');const operational=selected.some(x=>['competence','operationnel','mutualisation'].includes(x));
    let body='<div class="form-grid">';
    if(financial){body+=`<div class="form-subhead full"><h3>Contribution financière</h3></div>`;body+=input('amount','Montant ou fourchette envisagée (€)','text',{req:true,placeholder:'Ex. 1 000 à 3 000 €'});body+=input('frequency','Fréquence de versement','select',{options:['Ponctuel','Mensuel','Trimestriel','Annuel']});body+=input('fundUse','Affectation des fonds','select',{req:true,options:['Soutien général non affecté','Affecté à un projet précis']});if(get('fundUse')==='Affecté à un projet précis')body+=input('fundProject','Précisez le projet','text',{req:true});body+=input('receipt','Justificatif comptable attendu','select',{options:['Reçu fiscal Cerfa','Facture','Convention de subvention','Aucun']});}
    if(natural){body+=`<div class="form-subhead full"><h3>Apport en nature / locaux</h3></div>`;body+=input('inKind','Type d’apport matériel','checks',{req:true,options:['Salles & locaux','Impression','Matériel informatique / audiovisuel','Traiteur / événementiel','Licences logicielles','Autre'],full:true});body+=input('inKindDescription','Description, quantités et périodes disponibles','textarea',{req:true,full:true});body+=input('inKindValue','Valorisation estimée (€ HT)','number',{min:0});if((get('inKind')||[]).includes('Salles & locaux')){body+=input('venueAddress','Adresse du lieu','text',{req:true});body+=input('venueCapacity','Capacité d’accueil','number',{req:true,min:1});body+=input('venuePmr','Accessibilité PMR','radio',{req:true,options:['Oui','Non']});body+=input('venueErp','Conformité ERP','radio',{req:true,options:['Oui','Non']});}}
    if(operational){body+=`<div class="form-subhead full"><h3>Compétences / intervention</h3></div>`;body+=input('skills','Domaines d’intervention','checks',{options:['Juridique','Psychologique / social','Pédagogie / animation','Communication / graphisme','IT / web','Gestion / comptabilité','Logistique terrain','Autre'],full:true});body+=input('volume','Volume estimé (heures/mois, jours/an ou interventions)','text');body+=input('minors','Les intervenants seront-ils en contact direct avec des mineurs ?','radio',{req:true,options:['Oui','Non'],full:true});if(get('minors')==='Oui')body+='<div class="form-note warning full">Une vigilance renforcée est nécessaire : encadrement adapté, protection de l’enfance et vérifications d’honorabilité applicables selon le cadre légal.</div>';}
    body+=`<div class="form-subhead full"><h3>Votre proposition</h3></div>`;body+=input('proposal','Description détaillée et motivations','textarea',{req:true,minlength:50,full:true,placeholder:'Décrivez le projet, les bénéficiaires, les objectifs et ce qui vous motive (50 caractères minimum).'});body+=input('startDate','Date de démarrage souhaitée','date',{req:true});body+=input('duration','Durée envisagée','select',{req:true,options:['Action ponctuelle','Année scolaire','Année civile','Pluriannuel · 2 ans','Pluriannuel · 3 ans']});body+=input('calendarConstraints','Contraintes calendaires internes','textarea',{full:true});
    return section('Contributions & calendrier','Indiquez les moyens envisagés et le calendrier. Les rubriques suivent les partenariats sélectionnés.',body+'</div>');
  }
  function documentsStep(){
    let body=`<div class="form-grid">${input('visibility','Attentes en visibilité / contreparties','checks',{req:true,options:['Nom ou logo sur le site et les réseaux','Logo sur les supports de l’action','Communiqué de presse / publication croisée','Prise de parole lors d’un événement','Bilan d’impact annuel','Session de sensibilisation dans notre structure','Aucune contrepartie souhaitée','Autre'],full:true})}`;
    if((get('visibility')||[]).includes('Autre'))body+=input('visibilityOther','Précisez la contrepartie','text',{req:true,full:true});
    if(['entreprise','media','fondation'].includes(get('profile'))){body+=input('exclusivity','Demandez-vous une exclusivité sectorielle ?','radio',{req:true,options:['Non','Oui']});if(get('exclusivity')==='Oui')body+=input('exclusivityDetails','Précisez le secteur et la durée','text',{req:true});}
    body+=input('discovery','Comment avez-vous connu Les Voix Claires 92 ?','select',{req:true,options:['Réseaux sociaux','Site web','Presse','Recommandation','Événement','Recherche Google','Contact direct','Autre']});if(get('discovery')==='Autre')body+=input('discoveryOther','Précisez','text',{req:true});
    const profile=get('profile');const docs=profile==='association'||profile==='fondation'?'récépissé / publication JOAFE et statuts à jour':profile==='collectif'?'présentation ou charte du collectif':profile==='ecole'||profile==='collectivite'?'projet pédagogique, mandat ou délibération':profile==='entreprise'||profile==='independant'?'extrait Kbis récent ou avis de situation SIRENE':'document de présentation de la structure';
    body+=`<div class="form-field full"><label for="documents">Pièces justificatives <span class="optional">facultatif</span></label><p class="field-hint">Pour votre profil : ${esc(docs)}. Attestation d’assurance RC recommandée pour prêt de locaux / intervention terrain. Logo HD et plaquette facultatifs. PDF, PNG, JPG, JPEG ou SVG · 5 Mo maximum par fichier.</p><div class="upload-box"><input id="documents" name="documents" type="file" multiple accept=".pdf,.png,.jpg,.jpeg,.svg"><p id="file-names">Choisir des fichiers ou les déposer ici</p></div><span class="field-error"></span></div>`;
    return section('Visibilité & documents','Ajoutez seulement les pièces utiles à l’examen de votre demande.',body+'</div>');
  }
  function reviewStep(){
    const a=state.answers;const display=Object.entries(a).filter(([k,v])=>v!==undefined&&v!==''&&!['truth','privacy','publicChecks','ethics','childSafety','noCommitment','referenceConsent','newsConsent','signatureName','signatureRole','signedAt','localLaw','adult'].includes(k));
    const labels={orgName:'Structure',profile:'Profil',repEmail:'Email de contact',repPhone:'Téléphone',partnerships:'Partenariats',topics:'Thématiques',territory:'Territoire',proposal:'Proposition',amount:'Montant',startDate:'Démarrage'};
    const summary=display.map(([k,v])=>`<div class="review-row"><span>${esc(labels[k]||k.replace(/[A-Z]/g,' $&'))}</span><strong>${esc(Array.isArray(v)?v.join(', '):v)}</strong></div>`).join('');
    let body=`<div class="review-card"><h3>Récapitulatif de votre demande</h3>${summary||'<p>Complétez les étapes précédentes.</p>'}</div><div class="form-grid"><div class="form-subhead full"><h3>Engagements obligatoires</h3><p>Votre demande ne sera transmise qu’après confirmation de ces points.</p></div>`;
    commitments.forEach(([id,text])=>body+=input(id,text,'check',{req:true,full:true}));
    body+=input('referenceConsent','Si le partenariat est validé, autoriser la mention du nom et du logo de notre structure (facultatif)','check',{full:true});body+=input('newsConsent,'+'Recevoir occasionnellement les actualités de l’association (facultatif)','check',{full:true});
    body+=`<div class="form-subhead full"><h3>Signature électronique déclarative</h3></div>`;body+=input('signatureName','Nom et prénom du signataire','text',{req:true});body+=input('signatureRole','Fonction','text',{req:true});body+=input('signedAt','Date et heure','text',{req:true,placeholder:new Date().toLocaleString('fr-FR')});
    return section('Dernière vérification','Relisez le résumé, confirmez les engagements et signez votre demande.',body+'</div>');
  }
  const renderers=[profileStep,contactStep,projectStep,contributionStep,documentsStep,reviewStep];
  function sync(){
    content.querySelectorAll('input,select,textarea').forEach(el=>{if(el.type==='file')return;if(el.type==='checkbox'&&el.name){const els=[...content.querySelectorAll(`input[type="checkbox"][name="${CSS.escape(el.name)}"]`)];if(els.length>1){set(el.name,els.filter(x=>x.checked).map(x=>x.value));return;}set(el.name,el.checked?true:'');return;}if(el.type==='radio'){if(el.checked)set(el.name,el.value);return;}set(el.name,el.value);});
    try{localStorage.setItem(STORE,JSON.stringify({answers:state.answers}));document.querySelector('#status').textContent='Brouillon enregistré automatiquement sur cet appareil.';}catch{document.querySelector('#status').textContent='Sauvegarde locale indisponible.';}
  }
  function updateConditions(){
    content.querySelectorAll('[data-when]').forEach(w=>{const id=w.dataset.when, target=w.dataset.equals;let current=get(id);const visible=Array.isArray(current)?current.includes(target):String(current)===target;w.hidden=!visible;w.querySelectorAll('input,select,textarea').forEach(el=>el.disabled=!visible);});
  }
  function render(){
    content.innerHTML=renderers[step]();document.querySelector('#step-count').textContent=`Étape ${step+1} sur 6 · ${steps[step]}`;document.querySelector('#progress-fill').style.width=`${((step+1)/6)*100}%`;
    document.querySelector('#back').hidden=step===0;document.querySelector('#forward').hidden=step===5;document.querySelector('#send').hidden=step!==5;
    document.querySelector('#step-list').innerHTML=steps.map((x,i)=>`<li class="${i===step?'current':i<step?'done':''}"><span>${i<step?'✓':i+1}</span>${x}</li>`).join('');
    updateConditions();content.focus({preventScroll:true});
  }
  function validate(){
    sync();updateConditions();let valid=true;
    content.querySelectorAll('.field-error').forEach(x=>x.textContent='');content.querySelectorAll('.form-field').forEach(w=>w.classList.remove('has-error'));
    content.querySelectorAll('.form-field').forEach(w=>{
      if(w.hidden)return;let msg='';const id=w.dataset.id;const inputs=[...w.querySelectorAll('input,select,textarea')].filter(x=>!x.disabled);const first=inputs[0];
      if(first?.required){if(first.type==='checkbox'&&first.name===''){}else if(first.type==='checkbox'&&first.id&&first.name===first.id&&!first.checked)msg='Cette confirmation est obligatoire.';else if(first.type==='radio'&&!inputs.some(x=>x.checked))msg='Choisissez une réponse.';else if(first.type==='checkbox'&&inputs.length>1&&!inputs.some(x=>x.checked))msg='Sélectionnez au moins une réponse.';else if(!['checkbox','radio','file'].includes(first.type)&&!first.value.trim())msg='Ce champ est obligatoire.';}
      if(!msg&&first?.value&&first.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(first.value))msg='Adresse email invalide.';
      if(!msg&&first?.value&&first.type==='url'){try{const u=new URL(first.value);if(!['http:','https:'].includes(u.protocol))throw 0;}catch{msg='Saisissez une URL commençant par https://.';}}
      if(!msg&&first?.value&&first.type==='tel'&&!/^\+?[0-9 .()\-/]{8,20}$/.test(first.value))msg='Numéro de téléphone invalide.';
      if(!msg&&first?.value&&first.pattern){const normalized=id==='siret'?first.value.replace(/\s/g,''):first.value;if(!(new RegExp(first.pattern)).test(normalized))msg=id==='uai'?'Format UAI : 7 chiffres puis une lettre majuscule.':id==='rna'?'Format RNA attendu : W suivi de 9 chiffres.':'Le SIRET doit contenir 14 chiffres.';}
      if(!msg&&id==='proposal'&&first.value.trim().length<50)msg='Décrivez votre proposition en au moins 50 caractères.';
      if(!msg&&id==='createdYear'&&(!/^\d{4}$/.test(first.value)||Number(first.value)>new Date().getFullYear()))msg='Saisissez une année valide sur 4 chiffres.';
      if(!msg&&id==='documents'){for(const file of first.files){if(file.size>5*1024*1024){msg=`${file.name} dépasse 5 Mo.`;break;}if(!/\.(pdf|png|jpe?g|svg)$/i.test(file.name)){msg=`Format refusé : ${file.name}.`;break;}}}
      if(!msg&&id==='partnerships'&&!(state.answers.partnerships||[]).length)msg='Choisissez au moins un type de partenariat.';
      if(msg){valid=false;w.classList.add('has-error');w.querySelector('.field-error').textContent=msg;}
    });
    if(!valid)content.querySelector('.has-error')?.scrollIntoView({behavior:'smooth',block:'center'});return valid;
  }
  function showConfirmation(caseNumber){document.querySelector('.wizard-layout').hidden=true;document.querySelector('.partnership-hero').hidden=true;const box=document.querySelector('#confirmation');box.hidden=false;box.innerHTML=`<div class="success-icon">✓</div><span class="eyebrow">Demande transmise</span><h2>Merci pour votre proposition.</h2><p>Votre demande est bien arrivée à notre équipe. Conservez votre numéro de dossier pour vos échanges.</p><div class="case-number">${esc(caseNumber)}</div><p class="small-note">Notre Bureau étudiera votre proposition. Aucun partenariat n’est conclu avant signature d’une convention écrite.</p>`;window.scrollTo({top:0,behavior:'smooth'});}
  document.querySelector('#forward').addEventListener('click',()=>{if(!validate())return;sync();step=Math.min(5,step+1);render();window.scrollTo({top:0,behavior:'smooth'});});
  document.querySelector('#back').addEventListener('click',()=>{sync();step=Math.max(0,step-1);render();window.scrollTo({top:0,behavior:'smooth'});});
  document.querySelector('#reset-draft').addEventListener('click',()=>{if(!confirm('Effacer le brouillon enregistré sur cet appareil ?'))return;localStorage.removeItem(STORE);state.answers={};state.files=[];step=0;render();});
  form.addEventListener('input',e=>{sync();if(e.target.matches('[name="profile"],[name="partnerships"],[name="topics"],[name="territory"],[name="inKind"],[name="visibility"],[name="affiliated"],[name="differentContact"],[name="hosted"],[name="hasEmployees"],[name="localLaw"],[name="fundUse"],[name="exclusivity"],[name="discovery"],[name="minors"],[name="foundationType"]'))render();});
  form.addEventListener('change',e=>{
    if(e.target.type==='file'){
      const files=[...e.target.files];const error=files.find(f=>f.size>5*1024*1024||!/\.(pdf|png|jpe?g|svg)$/i.test(f.name));
      if(error){e.target.value='';document.querySelector('#file-names').textContent=`Fichier non accepté : ${error.name}`;}else{state.files=files;document.querySelector('#file-names').textContent=files.length?files.map(f=>`${f.name} (${(f.size/1024/1024).toFixed(2)} Mo)`).join(' · '):'Choisir des fichiers ou les déposer ici';}
      return;
    }
    sync();updateConditions();
  });
  form.addEventListener('submit',async e=>{
    e.preventDefault();if(!validate())return;sync();
    const button=document.querySelector('#send');button.disabled=true;button.textContent='Envoi en cours…';
    const caseNumber=`LVC92-PART-${new Date().getFullYear()}-${String(Math.floor(1000+Math.random()*9000))}`;
    const payload={caseNumber,profile:state.answers.profile,submittedAt:new Date().toISOString(),answers:state.answers};
    const body=new FormData();body.append('submission',JSON.stringify(payload));state.files.forEach(file=>body.append('files',file,file.name));
    try{
      const response=await fetch(API,{method:'POST',body});let result={};try{result=await response.json();}catch{}
      if(!response.ok)throw new Error(result.error||'Le service de transmission n’est pas disponible.');
      localStorage.removeItem(STORE);showConfirmation(result.caseNumber||caseNumber);
    }catch(error){document.querySelector('#status').textContent=error.message==='Failed to fetch'?'Connexion impossible. Votre brouillon est conservé.':`${error.message} Votre brouillon est conservé.`;button.disabled=false;button.innerHTML='Envoyer ma demande <span aria-hidden="true">→</span>';}
  });
  render();
})();
