(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();const Sn={shining:"models/body-shining.glb",raider:"models/body-raider.glb",vanisher:"models/body-vanisher.glb",grappler:"models/body-grappler.glb",beauty:"models/body-beauty.glb",flyer:"models/body-flyer.glb",rahu:"models/body-rahu.glb",lightning:"models/body-lightning.glb",beast:"models/body-beast.glb",bighead:"models/body-bighead.glb"},ou={basic:"models/gun-basic.glb",gatling:"models/gun-gatling.glb",sniper:"models/gun-sniper.glb",spread:"models/gun-spread.glb",flame:"models/gun-flame.glb",wave:"models/gun-wave.glb"},cu={standard:"models/legs-standard.glb",highjump:"models/legs-highjump.glb",formula:"models/legs-formula.glb",feather:"models/legs-feather.glb",stabilizer:"models/legs-stabilizer.glb",booster:"models/legs-booster.glb"},Ci={factory:{id:"factory",name:"Factory Original",description:"Esquema de pintura original de fábrica de cada chassi.",swatchPrimary:"#60a5fa",swatchAccent:"#f8fafc",override:null},cobalt:{id:"cobalt",name:"Cobalt & White",description:"Blindagem Azul Cobalto com placas brancas e visor ciano.",swatchPrimary:"#2563eb",swatchAccent:"#f1f5f9",override:{armor_primary:2450411,armor_secondary:15857145,frame_dark:1976635,visor_glow:3718648,visor_emissive:959977,accent_trim:6333946}},crimson:{id:"crimson",name:"Crimson & Obsidian",description:"Armadura Carmesim agressiva combinada com chassi Obsidiana.",swatchPrimary:"#dc2626",swatchAccent:"#18181b",override:{armor_primary:14427686,armor_secondary:2236459,frame_dark:1119002,visor_glow:16478597,visor_emissive:16007006,accent_trim:16347926}},emerald:{id:"emerald",name:"Emerald & Titanium",description:"Acabamento Esmeralda metálico com placas em Titânio escovado.",swatchPrimary:"#10b981",swatchAccent:"#cbd5e1",override:{armor_primary:1096065,armor_secondary:13358561,frame_dark:2042167,visor_glow:4906624,visor_emissive:2278750,accent_trim:16436245}},solar:{id:"solar",name:"Solar Gold & Graphite",description:"Chassi Dourado Solar de campeonato sobre estrutura Grafite.",swatchPrimary:"#eab308",swatchAccent:"#334155",override:{armor_primary:15381256,armor_secondary:3359061,frame_dark:988970,visor_glow:3718648,visor_emissive:165063,accent_trim:16707722}}},Ot={shining:{id:"shining",name:"RX-01 Shining Frame",description:"Mobile Suit equilibrado: V-fin dourada, beam sabers dorsais, 1 salto + 1 air dash preciso.",modelFile:Sn.shining,primaryColor:2782955,accentColor:3718648,maxHp:1e3,downThreshold:120,knockbackResist:1,moveSpeed:9.2,groundAccel:58,groundFriction:46,airAccel:28,airFriction:8,jumpVelocity:12.2,airJumpVelocity:10.6,fallGravityMult:1,maxAirJumps:0,maxAirDashes:1,dashSpeed:19.5,dashStartupFrames:3,dashActiveFrames:11,dashRecoveryFrames:8,dashCooldownFrames:16,dashTurnRateRadPerTick:0,dashStealthAlpha:1,hitboxScale:1},raider:{id:"raider",name:"MR-04 Raider Scout",description:"Unidade tática de reconhecimento: salto duplo aéreo, radar de ombro e air dash ágil.",modelFile:Sn.raider,primaryColor:2082682,accentColor:16436245,maxHp:880,downThreshold:98,knockbackResist:1.08,moveSpeed:10.4,groundAccel:68,groundFriction:52,airAccel:35,airFriction:9,jumpVelocity:12.6,airJumpVelocity:11.4,fallGravityMult:.96,maxAirJumps:1,maxAirDashes:1,dashSpeed:20.5,dashStartupFrames:2,dashActiveFrames:10,dashRecoveryFrames:6,dashCooldownFrames:12,dashTurnRateRadPerTick:.02,dashStealthAlpha:1,hitboxScale:.9},vanisher:{id:"vanisher",name:"SV-09 Phantom Frame",description:"Chassi furtivo de lâminas dorsais: air dash longo com camuflagem óptica e hitbox compacto.",modelFile:Sn.vanisher,primaryColor:14691926,accentColor:16007006,maxHp:940,downThreshold:110,knockbackResist:1.02,moveSpeed:9.7,groundAccel:62,groundFriction:44,airAccel:30,airFriction:7,jumpVelocity:11.9,airJumpVelocity:10.4,fallGravityMult:1,maxAirJumps:0,maxAirDashes:1,dashSpeed:23,dashStartupFrames:4,dashActiveFrames:14,dashRecoveryFrames:9,dashCooldownFrames:18,dashTurnRateRadPerTick:0,dashStealthAlpha:.25,hitboxScale:.92},grappler:{id:"grappler",name:"MG-88 Heavy Titan",description:"Unidade de cerco blindada: 1220 HP, 4 propulsores pesados, resistência a knockback e dash explosivo.",modelFile:Sn.grappler,primaryColor:7043732,accentColor:16096779,maxHp:1220,downThreshold:165,knockbackResist:.62,moveSpeed:8.1,groundAccel:52,groundFriction:50,airAccel:22,airFriction:9,jumpVelocity:11.1,airJumpVelocity:9.8,fallGravityMult:1.08,maxAirJumps:0,maxAirDashes:1,dashSpeed:21.8,dashStartupFrames:2,dashActiveFrames:8,dashRecoveryFrames:10,dashCooldownFrames:20,dashTurnRateRadPerTick:0,dashStealthAlpha:1,hitboxScale:1.14},beauty:{id:"beauty",name:"AB-07 Seraph Wing",description:"Mobile Frame aéreo de asas múltiplas: 2 Air Dashes consecutivos e queda suavizada.",modelFile:Sn.beauty,primaryColor:11032055,accentColor:16020150,maxHp:910,downThreshold:104,knockbackResist:1.05,moveSpeed:9.5,groundAccel:60,groundFriction:44,airAccel:38,airFriction:6.5,jumpVelocity:12.8,airJumpVelocity:11.2,fallGravityMult:.68,maxAirJumps:0,maxAirDashes:2,dashSpeed:18.8,dashStartupFrames:2,dashActiveFrames:11,dashRecoveryFrames:6,dashCooldownFrames:10,dashTurnRateRadPerTick:.03,dashStealthAlpha:1,hitboxScale:.92},flyer:{id:"flyer",name:"TF-12 Delta Vector",description:"Frame delta transformável: curva vetorial em pleno Air Dash + aceleração aérea extrema.",modelFile:Sn.flyer,primaryColor:959977,accentColor:8702998,maxHp:950,downThreshold:112,knockbackResist:.98,moveSpeed:9.8,groundAccel:63,groundFriction:45,airAccel:40,airFriction:7,jumpVelocity:12.4,airJumpVelocity:10.8,fallGravityMult:.86,maxAirJumps:0,maxAirDashes:1,dashSpeed:21.2,dashStartupFrames:3,dashActiveFrames:13,dashRecoveryFrames:7,dashCooldownFrames:15,dashTurnRateRadPerTick:.11,dashStealthAlpha:1,hitboxScale:.96},rahu:{id:"rahu",name:"RH-III Bio-Reaper",description:"Unidade Biomecânica de Elite: carapaça branco-osso com chifres duplos, 1080 HP, salto duplo e air dash devastador.",modelFile:Sn.rahu,primaryColor:14870768,accentColor:15680580,maxHp:1080,downThreshold:138,knockbackResist:.85,moveSpeed:9.9,groundAccel:64,groundFriction:46,airAccel:36,airFriction:7.5,jumpVelocity:12.6,airJumpVelocity:11.2,fallGravityMult:.92,maxAirJumps:1,maxAirDashes:1,dashSpeed:22.6,dashStartupFrames:3,dashActiveFrames:13,dashRecoveryFrames:7,dashCooldownFrames:14,dashTurnRateRadPerTick:.05,dashStealthAlpha:1,hitboxScale:1.04},lightning:{id:"lightning",name:"LS-05 Sky Breaker",description:"Interceptor Supersônico: asas a jato com 4 propulsores, salto duplo + 2 Air Dashes de alta velocidade.",modelFile:Sn.lightning,primaryColor:2450411,accentColor:16436245,maxHp:930,downThreshold:106,knockbackResist:1.04,moveSpeed:9.6,groundAccel:60,groundFriction:45,airAccel:44,airFriction:6.2,jumpVelocity:12.9,airJumpVelocity:11.5,fallGravityMult:.76,maxAirJumps:1,maxAirDashes:2,dashSpeed:23.4,dashStartupFrames:2,dashActiveFrames:12,dashRecoveryFrames:6,dashCooldownFrames:11,dashTurnRateRadPerTick:.06,dashStealthAlpha:1,hitboxScale:.94},beast:{id:"beast",name:"BB-08 Solar Fang",description:"Predador Terrestre Veloz: armadura agressiva de alta aceleração, corrida ultrarrápida e dash curto.",modelFile:Sn.beast,primaryColor:15357964,accentColor:16436245,maxHp:980,downThreshold:118,knockbackResist:.92,moveSpeed:11.2,groundAccel:78,groundFriction:58,airAccel:32,airFriction:8.5,jumpVelocity:12,airJumpVelocity:10.6,fallGravityMult:1.02,maxAirJumps:0,maxAirDashes:1,dashSpeed:21.8,dashStartupFrames:2,dashActiveFrames:9,dashRecoveryFrames:5,dashCooldownFrames:10,dashTurnRateRadPerTick:.03,dashStealthAlpha:1,hitboxScale:1},bighead:{id:"bighead",name:"FB-02 Seal Titan",description:"Tanque Saltador Clássico: capacete arredondado superdimensionado, 1140 HP, resistência alta e salto duplo elástico.",modelFile:Sn.bighead,primaryColor:3718648,accentColor:16498468,maxHp:1140,downThreshold:150,knockbackResist:.74,moveSpeed:8.7,groundAccel:58,groundFriction:48,airAccel:30,airFriction:8,jumpVelocity:13,airJumpVelocity:11.6,fallGravityMult:.96,maxAirJumps:1,maxAirDashes:1,dashSpeed:18.6,dashStartupFrames:3,dashActiveFrames:10,dashRecoveryFrames:7,dashCooldownFrames:15,dashTurnRateRadPerTick:.02,dashStealthAlpha:1,hitboxScale:1.08}},fn={basic:{id:"basic",name:"RX Beam Rifle",description:"Rifle de feixe padrão: rajada de 3 disparos de plasma balanceados com homing angular suave.",color:3718648,projectileKind:"bolt",burstCount:3,pelletsPerShot:1,pelletFanRad:0,burstIntervalFrames:5,startupFrames:4,recoveryFrames:10,cooldownFrames:20,projectileSpeed:20.5,projectileRadius:.22,arcGravity:0,ttlFrames:62,maxTurnRateRadPerTick:.038,spreadRad:.04,damage:44,downPower:34,knockbackSpeed:6.2,knockbackUp:3.4,instantKnockdown:!1,recoilImpulse:1.8},gatling:{id:"gatling",name:"G-06 Rotary Gatling",description:"Metralhadora rotativa de 6 canos: rajada de 5 feixes rápidos para pressão constante.",color:16498468,projectileKind:"bolt",burstCount:5,pelletsPerShot:1,pelletFanRad:0,burstIntervalFrames:3,startupFrames:5,recoveryFrames:12,cooldownFrames:24,projectileSpeed:22,projectileRadius:.18,arcGravity:0,ttlFrames:50,maxTurnRateRadPerTick:.022,spreadRad:.11,damage:28,downPower:22,knockbackSpeed:4.5,knockbackUp:2.2,instantKnockdown:!1,recoilImpulse:2.3},sniper:{id:"sniper",name:"Rail Sniper Cannon",description:"Canhão eletromagnético longo: feixe hipersônico único com knockdown imediato.",color:16007006,projectileKind:"bolt",burstCount:1,pelletsPerShot:1,pelletFanRad:0,burstIntervalFrames:1,startupFrames:9,recoveryFrames:18,cooldownFrames:38,projectileSpeed:34,projectileRadius:.26,arcGravity:0,ttlFrames:44,maxTurnRateRadPerTick:.008,spreadRad:0,damage:135,downPower:140,knockbackSpeed:12.5,knockbackUp:6.4,instantKnockdown:!0,recoilImpulse:4.8},spread:{id:"spread",name:"Tri-Scatter Bazooka",description:"Lançador triplo em leque: dispara 3 feixes simultâneos letal a curta e média distância.",color:3462041,projectileKind:"bolt",burstCount:2,pelletsPerShot:3,pelletFanRad:.19,burstIntervalFrames:7,startupFrames:5,recoveryFrames:13,cooldownFrames:26,projectileSpeed:19.5,projectileRadius:.21,arcGravity:0,ttlFrames:46,maxTurnRateRadPerTick:.018,spreadRad:.02,damage:34,downPower:28,knockbackSpeed:5.8,knockbackUp:3,instantKnockdown:!1,recoilImpulse:2.8},flame:{id:"flame",name:"Thermite Plasma Gun",description:"Incinerador térmico de curto alcance: rajada incandescente em arco de altíssimo impacto.",color:16347926,projectileKind:"flame",burstCount:4,pelletsPerShot:1,pelletFanRad:0,burstIntervalFrames:3,startupFrames:4,recoveryFrames:12,cooldownFrames:26,projectileSpeed:16.2,projectileRadius:.34,arcGravity:10.5,ttlFrames:26,maxTurnRateRadPerTick:.028,spreadRad:.07,damage:56,downPower:42,knockbackSpeed:7.4,knockbackUp:4.2,instantKnockdown:!1,recoilImpulse:2.2},wave:{id:"wave",name:"Harmonic Beam Cannon",description:"Canhão de ondas de plasma largas com anéis de energia e forte controle de zona.",color:12616956,projectileKind:"wave",burstCount:2,pelletsPerShot:1,pelletFanRad:0,burstIntervalFrames:8,startupFrames:6,recoveryFrames:12,cooldownFrames:24,projectileSpeed:17.8,projectileRadius:.44,arcGravity:0,ttlFrames:66,maxTurnRateRadPerTick:.036,spreadRad:0,damage:64,downPower:48,knockbackSpeed:7.2,knockbackUp:3.8,instantKnockdown:!1,recoilImpulse:2.4}},Xn={standard:{id:"standard",name:"Standard Bomb",description:"Arco balístico clássico que passa por cima de obstáculos baixos e gera explosão ampla.",color:16347926,count:1,fanAngleRad:0,startupFrames:5,recoveryFrames:10,cooldownFrames:72,launchSpeed:13.5,launchArcY:11.2,gravity:25,projectileRadius:.3,blastShape:"sphere",shockwaveHeight:0,blastRadius:2.85,blastDurationFrames:18,maxFlightFrames:95,isGeoTrap:!1,trapArmFrames:0,trapLifeFrames:0,trapTriggerRadius:0,damage:105,downPower:95,knockbackSpeed:9.8,knockbackUp:8.6,instantKnockdown:!1,appliesFreeze:!1},gemini:{id:"gemini",name:"Gemini Bomb",description:"Dispara 2 bombas em leque para controlar espaço e punir esquivas laterais.",color:11032055,count:2,fanAngleRad:.24,startupFrames:6,recoveryFrames:12,cooldownFrames:86,launchSpeed:13,launchArcY:10.6,gravity:25,projectileRadius:.26,blastShape:"sphere",shockwaveHeight:0,blastRadius:2.25,blastDurationFrames:16,maxFlightFrames:90,isGeoTrap:!1,trapArmFrames:0,trapLifeFrames:0,trapTriggerRadius:0,damage:78,downPower:70,knockbackSpeed:8.2,knockbackUp:7.4,instantKnockdown:!1,appliesFreeze:!1},freeze:{id:"freeze",name:"Freeze Bomb",description:"Bomba criogênica de arco ágil: menor dano, mas desacelera o oponente atingido.",color:2282478,count:1,fanAngleRad:0,startupFrames:5,recoveryFrames:9,cooldownFrames:80,launchSpeed:14.8,launchArcY:9.8,gravity:24,projectileRadius:.28,blastShape:"sphere",shockwaveHeight:0,blastRadius:3.1,blastDurationFrames:20,maxFlightFrames:88,isGeoTrap:!1,trapArmFrames:0,trapLifeFrames:0,trapTriggerRadius:0,damage:72,downPower:55,knockbackSpeed:6.2,knockbackUp:5.2,instantKnockdown:!1,appliesFreeze:!0},shockwave:{id:"shockwave",name:"Shockwave Bomb",description:"Ao tocar o piso gera uma onda expansiva rasteira larga que obriga o oponente a pular.",color:16436245,count:1,fanAngleRad:0,startupFrames:6,recoveryFrames:11,cooldownFrames:84,launchSpeed:13.8,launchArcY:10.4,gravity:26,projectileRadius:.3,blastShape:"shockwave",shockwaveHeight:1.05,blastRadius:4.9,blastDurationFrames:28,maxFlightFrames:90,isGeoTrap:!1,trapArmFrames:0,trapLifeFrames:0,trapTriggerRadius:0,damage:92,downPower:84,knockbackSpeed:8.8,knockbackUp:9.2,instantKnockdown:!1,appliesFreeze:!1},tomahawk:{id:"tomahawk",name:"Tomahawk Bomb",description:"Arco mais raso e muito mais veloz para punir erros de posicionamento rapidamente.",color:15680580,count:1,fanAngleRad:0,startupFrames:4,recoveryFrames:9,cooldownFrames:66,launchSpeed:21.5,launchArcY:6.4,gravity:22,projectileRadius:.28,blastShape:"sphere",shockwaveHeight:0,blastRadius:2.55,blastDurationFrames:15,maxFlightFrames:68,isGeoTrap:!1,trapArmFrames:0,trapLifeFrames:0,trapTriggerRadius:0,damage:98,downPower:90,knockbackSpeed:10.4,knockbackUp:7.2,instantKnockdown:!1,appliesFreeze:!1},geotrap:{id:"geotrap",name:"Geo Trap Bomb",description:"Pousa no piso como mina armada por 5s; detona por proximidade do inimigo ou ao expirar.",color:1096065,count:1,fanAngleRad:0,startupFrames:5,recoveryFrames:10,cooldownFrames:82,launchSpeed:12.2,launchArcY:9.2,gravity:26,projectileRadius:.32,blastShape:"sphere",shockwaveHeight:0,blastRadius:3,blastDurationFrames:18,maxFlightFrames:85,isGeoTrap:!0,trapArmFrames:14,trapLifeFrames:300,trapTriggerRadius:2.35,damage:112,downPower:105,knockbackSpeed:9.6,knockbackUp:8.8,instantKnockdown:!1,appliesFreeze:!1}},Rn={seeker:{id:"seeker",name:"Seeker Pod",description:"Drone autônomo que arma no ar e persegue o alvo em 3D até detonar por proximidade.",color:4906624,behavior:"seeker",spawnCount:1,maxActive:2,startupFrames:4,recoveryFrames:8,cooldownFrames:68,launchSpeed:7.5,launchUp:6.2,armFrames:20,lifeFrames:240,moveSpeed:7.8,turnRateRadPerTick:.065,bounceVelocityY:0,triggerRadius:1.55,podRadius:.34,blastRadius:2.3,blastDurationFrames:14,wallWidth:0,wallHeight:0,wallDurationFrames:0,pulseIntervalFrames:0,pulseCount:0,pulseSpeed:0,damage:82,downPower:68,knockbackSpeed:8.4,knockbackUp:6.2},spider:{id:"spider",name:"Spider Pod",description:"Desce ao piso da arena e patrulha em direção ao oponente cortando rotas terrestres.",color:16020150,behavior:"spider",spawnCount:1,maxActive:2,startupFrames:4,recoveryFrames:8,cooldownFrames:64,launchSpeed:9,launchUp:4.5,armFrames:18,lifeFrames:270,moveSpeed:8.6,turnRateRadPerTick:.085,bounceVelocityY:0,triggerRadius:1.65,podRadius:.36,blastRadius:2.4,blastDurationFrames:14,wallWidth:0,wallHeight:0,wallDurationFrames:0,pulseIntervalFrames:0,pulseCount:0,pulseSpeed:0,damage:88,downPower:74,knockbackSpeed:8,knockbackUp:6.8},satellite:{id:"satellite",name:"Satellite Pod",description:"Flutua no ponto lançado e dispara 2 pulsos guiados em direção ao oponente.",color:6333946,behavior:"satellite",spawnCount:1,maxActive:2,startupFrames:4,recoveryFrames:9,cooldownFrames:76,launchSpeed:6.2,launchUp:7.2,armFrames:22,lifeFrames:230,moveSpeed:1.2,turnRateRadPerTick:.03,bounceVelocityY:0,triggerRadius:1.3,podRadius:.36,blastRadius:1.9,blastDurationFrames:12,wallWidth:0,wallHeight:0,wallDurationFrames:0,pulseIntervalFrames:55,pulseCount:2,pulseSpeed:17.5,damage:56,downPower:46,knockbackSpeed:6.5,knockbackUp:4.2},dolphin:{id:"dolphin",name:"Dolphin Pod",description:"Avança quicando em arcos rítmicos pelo piso rumo ao alvo, saltando sobre tiros baixos.",color:3718648,behavior:"dolphin",spawnCount:1,maxActive:2,startupFrames:4,recoveryFrames:8,cooldownFrames:64,launchSpeed:9.2,launchUp:6.5,armFrames:16,lifeFrames:250,moveSpeed:9.6,turnRateRadPerTick:.072,bounceVelocityY:8.6,triggerRadius:1.65,podRadius:.34,blastRadius:2.35,blastDurationFrames:14,wallWidth:0,wallHeight:0,wallDurationFrames:0,pulseIntervalFrames:0,pulseCount:0,pulseSpeed:0,damage:84,downPower:70,knockbackSpeed:8.6,knockbackUp:7},wall:{id:"wall",name:"Wall Barrier Pod",description:"Abre uma cortina vertical de energia que bloqueia passagem/tiros e causa dano de contato.",color:3003583,behavior:"wall",spawnCount:1,maxActive:2,startupFrames:5,recoveryFrames:9,cooldownFrames:86,launchSpeed:8.8,launchUp:5.2,armFrames:24,lifeFrames:95,moveSpeed:6,turnRateRadPerTick:.04,bounceVelocityY:0,triggerRadius:3.4,podRadius:.36,blastRadius:2.2,blastDurationFrames:16,wallWidth:4.4,wallHeight:3.2,wallDurationFrames:115,pulseIntervalFrames:0,pulseCount:0,pulseSpeed:0,damage:66,downPower:58,knockbackSpeed:9.2,knockbackUp:5.2},twin:{id:"twin",name:"Twin Flank Pod",description:"Lança 2 mini-pods simultâneos flanqueando pela esquerda e direita para encurralar o alvo.",color:16498468,behavior:"twin",spawnCount:2,maxActive:4,startupFrames:5,recoveryFrames:9,cooldownFrames:78,launchSpeed:8.4,launchUp:5.8,armFrames:18,lifeFrames:220,moveSpeed:8.8,turnRateRadPerTick:.075,bounceVelocityY:0,triggerRadius:1.4,podRadius:.28,blastRadius:1.85,blastDurationFrames:12,wallWidth:0,wallHeight:0,wallDurationFrames:0,pulseIntervalFrames:0,pulseCount:0,pulseSpeed:0,damage:54,downPower:46,knockbackSpeed:6.8,knockbackUp:5.2}},wn={standard:{id:"standard",name:"Standard Legs",description:"Perfil neutro: equilíbrio entre velocidade no chão, controle aéreo e salto.",speedMult:1,groundAccelMult:1,groundFrictionMult:1,airAccelMult:1,jumpMult:1,riseGravityMult:1,fallGravityMult:1,dashSpeedMult:1,dashDurationMult:1,dashCooldownMult:1,recoilMult:1,landingLagMult:1,knockbackResistMult:1},highjump:{id:"highjump",name:"High Jump Legs",description:"+18% impulso vertical e subida mais leve para dominar o espaço acima dos obstáculos.",speedMult:.93,groundAccelMult:.96,groundFrictionMult:1,airAccelMult:1.15,jumpMult:1.18,riseGravityMult:.9,fallGravityMult:.95,dashSpeedMult:1.03,dashDurationMult:1,dashCooldownMult:1,recoilMult:1,landingLagMult:1,knockbackResistMult:1},formula:{id:"formula",name:"Formula Legs",description:"+20% velocidade terrestre e aceleração agressiva, com leve redução na altura do salto.",speedMult:1.2,groundAccelMult:1.28,groundFrictionMult:1.18,airAccelMult:.95,jumpMult:.9,riseGravityMult:1.04,fallGravityMult:1.04,dashSpeedMult:1.08,dashDurationMult:1,dashCooldownMult:.95,recoilMult:1,landingLagMult:1,knockbackResistMult:1.04},feather:{id:"feather",name:"Feather Legs",description:"Reduz gravidade de queda (-32%) e eleva aceleração aérea (+32%) para flutuação precisa.",speedMult:.97,groundAccelMult:.98,groundFrictionMult:.96,airAccelMult:1.32,jumpMult:1.08,riseGravityMult:.94,fallGravityMult:.68,dashSpeedMult:1.02,dashDurationMult:1.05,dashCooldownMult:.95,recoilMult:1.05,landingLagMult:.85,knockbackResistMult:1.06},stabilizer:{id:"stabilizer",name:"Stabilizer Legs",description:"Reduz recuo das Guns (-55%), corta lag de aterrissagem (-50%) e reforça resistência a knockback.",speedMult:.92,groundAccelMult:1.08,groundFrictionMult:1.32,airAccelMult:.92,jumpMult:.94,riseGravityMult:1.02,fallGravityMult:1.06,dashSpeedMult:.96,dashDurationMult:1,dashCooldownMult:1.05,recoilMult:.45,landingLagMult:.5,knockbackResistMult:.72},booster:{id:"booster",name:"Booster Legs",description:"Turbinas nas panturrilhas: +18% velocidade de Air Dash, +25% duração e -28% cooldown.",speedMult:1.04,groundAccelMult:1.05,groundFrictionMult:1,airAccelMult:1.08,jumpMult:.98,riseGravityMult:1,fallGravityMult:1,dashSpeedMult:1.18,dashDurationMult:1.25,dashCooldownMult:.72,recoilMult:1,landingLagMult:.9,knockbackResistMult:1}},dn={balanced:{id:"balanced",name:"Strike Rival (Equilibrado)",description:"Strike Vanisher + Basic Gun + Standard Bomb + Seeker Pod + Standard Legs.",loadout:{body:"vanisher",gun:"basic",bomb:"standard",pod:"seeker",legs:"standard",paint:"factory"},preferredRangeMin:6,preferredRangeMax:11,aggression:.65,evadeSkill:.65},rusher:{id:"rusher",name:"Raider Blitz (Pressão)",description:"Little Raider + Gatling Gun + Gemini Bomb + Spider Pod + Formula Legs.",loadout:{body:"raider",gun:"gatling",bomb:"gemini",pod:"spider",legs:"formula",paint:"emerald"},preferredRangeMin:3.8,preferredRangeMax:8.2,aggression:.85,evadeSkill:.72},sniper:{id:"sniper",name:"Holosseum Ace (Zoner)",description:"Shining Fighter + Sniper Gun + Freeze Bomb + Satellite Pod + High Jump Legs.",loadout:{body:"shining",gun:"sniper",bomb:"freeze",pod:"satellite",legs:"highjump",paint:"cobalt"},preferredRangeMin:9,preferredRangeMax:14.5,aggression:.58,evadeSkill:.75},juggernaut:{id:"juggernaut",name:"Iron Juggernaut (Tanque)",description:"Metal Grappler + Dragon Flame + Shockwave Bomb + Wall Pod + Stabilizer Legs.",loadout:{body:"grappler",gun:"flame",bomb:"shockwave",pod:"wall",legs:"stabilizer",paint:"solar"},preferredRangeMin:3.2,preferredRangeMax:7.4,aggression:.78,evadeSkill:.55},valkyrie:{id:"valkyrie",name:"Sky Valkyrie (Aéreo)",description:"Aerial Beauty + Wave Pulse + Tomahawk Bomb + Dolphin Pod + Feather Legs.",loadout:{body:"beauty",gun:"wave",bomb:"tomahawk",pod:"dolphin",legs:"feather",paint:"factory"},preferredRangeMin:6.5,preferredRangeMax:12.2,aggression:.72,evadeSkill:.82},trickster:{id:"trickster",name:"Phantom Trickster (Tático)",description:"Trick Flyer + 3-Way Spread + Geo Trap + Twin Pod + Booster Legs.",loadout:{body:"flyer",gun:"spread",bomb:"geotrap",pod:"twin",legs:"booster",paint:"crimson"},preferredRangeMin:5,preferredRangeMax:10.5,aggression:.76,evadeSkill:.8},boss_rahu:{id:"boss_rahu",name:"Bio-Reaper Omega (Boss)",description:"RH-III Bio-Reaper + Harmonic Beam + Shockwave Bomb + Twin Pod + Booster Legs.",loadout:{body:"rahu",gun:"wave",bomb:"shockwave",pod:"twin",legs:"booster",paint:"factory"},preferredRangeMin:4.5,preferredRangeMax:10.8,aggression:.88,evadeSkill:.82},sky_breaker:{id:"sky_breaker",name:"Sky Breaker Ace (Interceptor)",description:"LS-05 Sky Breaker + Rail Sniper + Tomahawk Bomb + Satellite Pod + Feather Legs.",loadout:{body:"lightning",gun:"sniper",bomb:"tomahawk",pod:"satellite",legs:"feather",paint:"factory"},preferredRangeMin:7.5,preferredRangeMax:13.8,aggression:.72,evadeSkill:.86},burning_fang:{id:"burning_fang",name:"Solar Fang Alpha (Besta Veloz)",description:"BB-08 Solar Fang + Thermite Plasma + Gemini Bomb + Dolphin Pod + Formula Legs.",loadout:{body:"beast",gun:"flame",bomb:"gemini",pod:"dolphin",legs:"formula",paint:"factory"},preferredRangeMin:2.8,preferredRangeMax:6.8,aggression:.9,evadeSkill:.74},seal_brawler:{id:"seal_brawler",name:"Seal Titan Classic (Big Head)",description:"FB-02 Seal Titan + Tri-Scatter + Geo Trap + Wall Pod + High Jump Legs.",loadout:{body:"bighead",gun:"spread",bomb:"geotrap",pod:"wall",legs:"highjump",paint:"factory"},preferredRangeMin:4.2,preferredRangeMax:9.2,aggression:.74,evadeSkill:.68}},Zr={body:"shining",gun:"basic",bomb:"standard",pod:"seeker",legs:"standard",paint:"factory"},Ql="balanced",De={FIXED_HZ:60,FIXED_DT:1/60,MAX_FRAME_DT:.1,MAX_TICKS_PER_FRAME:5,MATCH_DURATION_SECONDS:99,EPSILON:1e-4},Cn={orbital:{id:"orbital",name:"Orbital Hangar Deck",description:"Doca de lançamento de colônia espacial em simulação realista com 4 barricadas blindadas.",obstacles:[{id:"orb-nw",x:-4.2,z:-4,width:2.8,height:1.55,depth:2.2},{id:"orb-ne",x:4.2,z:-4,width:2.8,height:1.55,depth:2.2},{id:"orb-sw",x:-4.2,z:4,width:2.8,height:1.55,depth:2.2},{id:"orb-se",x:4.2,z:4,width:2.8,height:1.55,depth:2.2}],fogColor:396054,clearColor:330002,wallColor:3718648,wallEdgeColor:3718648,floorTint:14870768,keyLightColor:16774374,keyLightIntensity:1.24,fillLightColor:3718648,rimLightColor:16096779},urban:{id:"urban",name:"Sector-07 Urban Sim",description:"Simulação hiper-realista de setor urbano com prédios táticos, bunker central e horizonte de arranha-céus.",obstacles:[{id:"urb-c",x:0,z:0,width:2.5,height:1.65,depth:2.5},{id:"urb-nw",x:-5.4,z:-4.8,width:2.6,height:1.85,depth:2.4},{id:"urb-ne",x:5.4,z:-4.8,width:2.6,height:1.85,depth:2.4},{id:"urb-sw",x:-5.4,z:4.8,width:2.6,height:1.85,depth:2.4},{id:"urb-se",x:5.4,z:4.8,width:2.6,height:1.85,depth:2.4}],fogColor:594207,clearColor:528156,wallColor:2282478,wallEdgeColor:2282478,floorTint:14412542,keyLightColor:16771276,keyLightIntensity:1.18,fillLightColor:6333946,rimLightColor:3718648},holosseum:{id:"holosseum",name:"Neo Holosseum Core",description:"Câmara virtual cibernética com piso tático modular, corredores abertos e anéis holográficos orbitais.",obstacles:[{id:"hol-n",x:0,z:-5,width:4.2,height:1.5,depth:1.5},{id:"hol-s",x:0,z:5,width:4.2,height:1.5,depth:1.5},{id:"hol-w",x:-4.6,z:0,width:1.6,height:1.5,depth:3.4},{id:"hol-e",x:4.6,z:0,width:1.6,height:1.5,depth:3.4}],fogColor:396054,clearColor:396054,wallColor:6514417,wallEdgeColor:3718648,floorTint:14412542,keyLightColor:16317180,keyLightIntensity:1.12,fillLightColor:3718648,rimLightColor:8490232}},as="orbital",Ce={HALF_WIDTH:12,HALF_DEPTH:12,WALL_HEIGHT:6.5,FLOOR_Y:0,SPAWN_OFFSET_X:7.5,SPAWN_OFFSET_Z:0,OBSTACLES:Cn.orbital.obstacles},Je={GRAVITY_RISE:30,GRAVITY_FALL:42,GRAVITY_DASH_SCALE:.12,GROUND_SNAP_EPSILON:.04,ROBO_RADIUS:.62,ROBO_HEIGHT:1.55,ROBO_PUSH_STRENGTH:.5,GROUND_AIR_DASH_MIN_Y:.08,GROUND_DASH_POP_Y:4.2,KNOCKBACK_DAMPING_AIR:.96,KNOCKBACK_DAMPING_GROUND:.82,KNOCKBACK_BOUNCE_Y:.32,LANDING_LAG_FRAMES:4,STEP_UP_TOLERANCE:.18},$e={DOWN_DECAY_PER_TICK:.14,DOWN_DECAY_DELAY_FRAMES:75,KNOCKDOWN_MIN_FRAMES:22,KNOCKDOWN_MAX_FRAMES:68,DOWN_FRAMES:54,REBIRTH_INVULN_FRAMES:95,REBIRTH_PUSH_RADIUS:3.8,REBIRTH_PUSH_SPEED:13.5,REBIRTH_PUSH_UP:5.5,HIT_FLASH_FRAMES:8,MUZZLE_OFFSET_Y:.88,MUZZLE_OFFSET_FORWARD:.72,MUZZLE_OFFSET_RIGHT:.45,BOMB_SPAWN_Y:1.28,POD_SPAWN_Y:1.15,FREEZE_SLOW_FACTOR:.52,FREEZE_DURATION_FRAMES:110,MAX_ACTIVE_PROJECTILES:140,BLAST_VISUAL_FADE_POWER:.75,WALL_BARRIER_THICKNESS:.55,WALL_BARRIER_PUSH_SPEED:8.5,SHOCKWAVE_MIN_RADIUS_RATIO:.22,DOLPHIN_GRAVITY:26,TWIN_POD_LATERAL_SPREAD:.75},Ht={DEFAULT_DEADZONE:.14,MIN_DEADZONE:.12,MAX_DEADZONE:.15,TRIGGER_THRESHOLD:.35,DPAD_AXIS_THRESHOLD:.5,STANDARD_BUTTONS:{JUMP:0,BOMB:1,GUN:2,POD:3,DASH_PRIMARY:4,BOMB_ALT:5,DASH_ALT:6,GUN_ALT:7,PAUSE:9,DPAD_UP:12,DPAD_DOWN:13,DPAD_LEFT:14,DPAD_RIGHT:15},FALLBACK_BUTTONS:{JUMP:0,BOMB:1,GUN:3,POD:4,DASH_PRIMARY:6,BOMB_ALT:7,PAUSE:11}},bt={FOV:44,NEAR:.2,FAR:160,MIN_DISTANCE:13.5,MAX_DISTANCE:27,DISTANCE_PADDING:7.2,DISTANCE_FACTOR:1.12,ELEVATION_BASE:9.2,ELEVATION_FACTOR:.34,Z_OFFSET_RATIO:.86,LOOK_Y_OFFSET:.9,PAN_CLAMP_X:6.5,PAN_CLAMP_Z:5.5,SMOOTH_POS:.11,SMOOTH_LOOK:.14,SHAKE_DECAY:.84,SHAKE_HIT:.16,SHAKE_BLAST:.38,SHAKE_KNOCKDOWN:.32},wt={DECISION_INTERVAL_FRAMES:8,STRAFE_SWITCH_MIN_FRAMES:48,STRAFE_SWITCH_MAX_FRAMES:110,THREAT_DETECT_RADIUS:4.4,OBSTACLE_AVOID_DISTANCE:2,OBSTACLE_JUMP_CHANCE:.45,REBIRTH_RETREAT_DISTANCE:7.5,GUN_CONE_COS:.55,DASH_EVADE_CHANCE:.72,BOMB_MIN_RANGE:4.2,BOMB_MAX_RANGE:14.5,POD_MIN_RANGE:5,SHOCKWAVE_JUMP_MARGIN:1.15,GEOTRAP_AVOID_MARGIN:1.35,WALL_AVOID_MARGIN:1.2,SPECTATOR_AUTO_REMATCH_SEC:3.2,SPECTATOR_SEED_STRIDE:7919},Y={MAX_PIXEL_RATIO:2,CLEAR_COLOR:461846,FOG_COLOR:461846,FOG_NEAR:32,FOG_FAR:86,AMBIENT_INTENSITY:.62,HEMI_SKY:10082047,HEMI_GROUND:1450035,HEMI_INTENSITY:.52,DIR_LIGHT_COLOR:16775408,DIR_LIGHT_INTENSITY:1.08,DIR_LIGHT_POS:[12,22,14],FILL_LIGHT_COLOR:3718648,FILL_LIGHT_INTENSITY:.48,FILL_LIGHT_POS:[-14,10,-10],RIM_LIGHT_COLOR:8246268,RIM_LIGHT_INTENSITY:.56,RIM_LIGHT_POS:[0,11,-18],FLOOR_TEX_SIZE:512,WALL_TEX_SIZE:256,OBSTACLE_TEX_SIZE:256,BASE_COLOR:1120812,BASE_UPPER_HEIGHT:.6,BASE_LOWER_HEIGHT:1.4,BASE_UPPER_MARGIN:1.2,BASE_LOWER_MARGIN:2.6,PILLAR_OFFSET:12.9,PILLAR_WIDTH:.72,PILLAR_HEIGHT:7.4,PILLAR_BODY_COLOR:1582397,HOLO_RING_INNER_RADIUS:18.2,HOLO_RING_INNER_TUBE:.14,HOLO_RING_INNER_Y:3.4,HOLO_RING_INNER_SPEED:.14,HOLO_RING_INNER_COLOR:3718648,HOLO_RING_OUTER_RADIUS:22.4,HOLO_RING_OUTER_TUBE:.11,HOLO_RING_OUTER_Y:5.1,HOLO_RING_OUTER_SPEED:-.09,HOLO_RING_OUTER_COLOR:8490232,WALL_OPACITY:.22,WALL_EDGE_OPACITY:.48,BLOB_SHADOW_OPACITY:.46,BLOB_SHADOW_MIN_SCALE:.42,BLOB_SHADOW_HEIGHT_FADE:.12,TILT_MOVE_RAD:.18,TILT_DASH_RAD:.42,BOB_SPEED:.28,RECOIL_DECAY:.78,REBIRTH_BLINK_PERIOD:6,P1_RING_COLOR:3718648,P2_RING_COLOR:16007006,SHIELD_COLOR:8246268,SHIELD_OPACITY:.28,DASH_TRAIL_LIFE:10,GUN_TRAIL_LENGTH:2.15,GUN_TRAIL_OPACITY:.62,SNIPER_BEAM_SCALE_Z:3.4,BEAM_FLARE_SCALE:1.05,MUZZLE_FLARE_SCALE:1.55,SKYDOME_RADIUS:76,SKYDOME_ROTATE_SPEED:.012,HOLO_DOME_GRID_OPACITY:.08,ARMOR_NORMAL_SCALE:.88,WEAPON_NORMAL_SCALE:1.05,FLOOR_NORMAL_SCALE:.72,ENV_MAP_INTENSITY:1.25,ELECTRIC_ARC_SEGMENTS:7,ELECTRIC_ARC_RADIUS:.34,LIGHTNING_SPRITE_SCALE:1.35,PROJECTILE_SPARK_INTERVAL:2,BOMB_TRAIL_BEADS:5,BOMB_TRAIL_SPACING:.042,BOMB_TRAIL_OPACITY:.52,DANGER_RING_PULSE_SPEED:9,DANGER_RING_BASE_OPACITY:.42,DANGER_RING_PULSE_OPACITY:.24},Ue={PARTICLE_POOL_SIZE:220,RING_POOL_SIZE:28,FLARE_POOL_SIZE:20,FLARE_DEFAULT_LIFE:.22,HIT_SPARK_COLOR:16498468,HIT_FREEZE_COLOR:2282478,REBIRTH_WAVE_COLOR:8246268,HIT_PARTICLE_COUNT:12,HIT_PARTICLE_SPEED:8.5,HIT_PARTICLE_LIFE:.28,HIT_PARTICLE_SIZE:.14,BLAST_PARTICLE_COUNT:22,BLAST_PARTICLE_SPEED:11.5,BLAST_PARTICLE_LIFE:.42,BLAST_PARTICLE_SIZE:.22,JUMP_PARTICLE_COUNT:9,JUMP_PARTICLE_SPEED:4.8,JUMP_PARTICLE_LIFE:.26,JUMP_PARTICLE_SIZE:.13,LAND_PARTICLE_COUNT:10,LAND_PARTICLE_SPEED:5.4,LAND_PARTICLE_LIFE:.24,LAND_PARTICLE_SIZE:.12,DASH_PARTICLE_COUNT:12,DASH_PARTICLE_SPEED:10.2,DASH_PARTICLE_LIFE:.25,DASH_PARTICLE_SIZE:.15,REBIRTH_PARTICLE_COUNT:20,REBIRTH_PARTICLE_SPEED:9,REBIRTH_PARTICLE_LIFE:.48,REBIRTH_PARTICLE_SIZE:.16,PARTICLE_GRAVITY:14,PARTICLE_DRAG:.92,RING_DEFAULT_LIFE:.34,REBIRTH_RING_LIFE:.52},ce={DAMP_RATE:14,DAMP_FAST_RATE:22,IDLE_BREATH_SPEED:2.8,IDLE_BREATH_AMP:.025,IDLE_ARM_L_PITCH:-.18,IDLE_ARM_R_PITCH:-.22,HEAD_TRACK_MAX_RAD:35*Math.PI/180,RUN_LEG_SWING_RAD:.74,RUN_KNEE_BEND_RAD:.88,RUN_ARM_L_SWING_RAD:.58,RUN_ELBOW_L_BEND_RAD:-.55,RUN_TORSO_TWIST_RAD:.22,RUN_TORSO_ROLL_RAD:.06,RUN_BOB_AMP:.065,STRAFE_PELVIS_ROLL_RAD:.17,STRAFE_TORSO_ROLL_RAD:.13,STRAFE_LEG_SPREAD_RAD:.2,JUMP_LEG_L_TUCK_RAD:-.66,JUMP_LEG_R_TUCK_RAD:.3,JUMP_KNEE_L_BEND_RAD:1.05,JUMP_KNEE_R_BEND_RAD:.55,JUMP_ARM_L_BACK_RAD:.45,JUMP_TORSO_PITCH_RAD:-.14,FALL_LEG_EXTEND_RAD:.24,FALL_KNEE_BEND_RAD:.28,FALL_ARM_L_RAISE_RAD:-.36,LAND_SQUASH_Y:.16,LAND_TORSO_PITCH_RAD:.26,LAND_LEG_BEND_RAD:-.42,LAND_KNEE_BEND_RAD:.82,DASH_LEAN_X_RAD:.54,DASH_LEAN_Z_RAD:.38,DASH_LEG_TRAIL_RAD:.58,DASH_KNEE_TRAIL_RAD:.52,DASH_ARM_L_SWEEP_RAD:.58,DASH_WING_OPEN_RAD:.52,DASH_THRUSTER_IDLE_SCALE:.75,DASH_THRUSTER_MIN_SCALE:1.5,DASH_THRUSTER_MAX_SCALE:2.45,DASH_THRUSTER_PULSE_SPEED:38,GUN_AIM_ARM_R_PITCH_RAD:-.48,GUN_AIM_ELBOW_R_PITCH_RAD:-.24,GUN_AIM_TORSO_TWIST_RAD:-.24,GUN_AIM_GUARD_ARM_L_RAD:-.42,GUN_RECOIL_ARM_PITCH_RAD:-.52,GUN_RECOIL_ELBOW_R_PITCH_RAD:-.36,GUN_RECOIL_ARM_Z:.16,GUN_RECOIL_TORSO_TWIST_RAD:-.22,THROW_ARM_L_PITCH_RAD:-1.05,THROW_ELBOW_L_PITCH_RAD:-.6,THROW_TORSO_PITCH_RAD:.18,THROW_TORSO_TWIST_RAD:.28,KNOCKDOWN_LIMB_SPREAD_RAD:.78,KNOCKDOWN_HOLD_Y:.72,DOWN_HOLD_Y:.24,REBIRTH_GETUP_FRAMES:18,SHOWCASE_POSE_ARM_RAD:-.48,SHOWCASE_POSE_WING_RAD:.38},Re={BG_COLOR:396052,FOG_COLOR:396052,FOG_NEAR:9,FOG_FAR:28,CAMERA_FOV:38,CAMERA_DEFAULT_DIST:4.15,CAMERA_MIN_DIST:2.7,CAMERA_MAX_DIST:6.2,CAMERA_ELEVATION_Y:1.58,CAMERA_LOOK_Y:.92,CAMERA_VIEW_OFFSET_X:.58,CAMERA_SMOOTH:10,ORBIT_DRAG_SENSITIVITY:.0085,ZOOM_WHEEL_SENSITIVITY:.0022,AUTO_ROTATE_SPEED:.42,IDLE_AUTOROTATE_DELAY_SEC:2.2,PEDESTAL_RADIUS:1.55,PEDESTAL_HEIGHT:.24,PEDESTAL_RING_INNER:1.62,PEDESTAL_RING_OUTER:1.82,PEDESTAL_HOLO_SPEED:-.75,SWAP_PULSE_DURATION_SEC:.55,KEY_LIGHT_COLOR:16775406,KEY_LIGHT_INTENSITY:1.45,KEY_LIGHT_POS:[3.6,5.2,4.4],FILL_LIGHT_COLOR:3718648,FILL_LIGHT_INTENSITY:.85,FILL_LIGHT_POS:[-4.2,2.8,1.5],RIM_LIGHT_COLOR:8490232,RIM_LIGHT_INTENSITY:1.15,RIM_LIGHT_POS:[.4,3.4,-4.6],UNDER_LIGHT_COLOR:2282478,UNDER_LIGHT_INTENSITY:1.6,UNDER_LIGHT_DISTANCE:6,STORAGE_KEY:"robot-colosseum:v1:garage",STAT_MAX:{HP:1250,SPEED:13,JUMP:16.5,DASH:28,DOWN_RES:260,FIREPOWER:320}};function Ge(r,e,t){return r<e?e:r>t?t:r}function it(r,e){return Math.hypot(r,e)}function io(r){return Math.hypot(r.x,r.y,r.z)}function Gt(r){const e=io(r);return e<=De.EPSILON?{x:0,y:0,z:1}:{x:r.x/e,y:r.y/e,z:r.z/e}}function _i(r,e,t){const n=Gt(r),i=Gt(e),s=Ge(n.x*i.x+n.y*i.y+n.z*i.z,-1,1),a=Math.acos(s);if(a<=De.EPSILON||t<=0)return n;if(a<=t)return i;const o=t/a,c=Math.sin(a);if(c<=De.EPSILON)return n;const l=Math.sin((1-o)*a)/c,h=Math.sin(o*a)/c;return Gt({x:n.x*l+i.x*h,y:n.y*l+i.y*h,z:n.z*l+i.z*h})}function bs(r,e,t){const n=t.width*.5,i=t.depth*.5,s=Ge(r.x,t.x-n,t.x+n),a=Ge(r.y,Ce.FLOOR_Y,t.height),o=Ge(r.z,t.z-i,t.z+i),c=r.x-s,l=r.y-a,h=r.z-o;return c*c+l*l+h*h<=e*e}function Tc(r,e){return r.x-e<-12||r.x+e>Ce.HALF_WIDTH||r.z-e<-12||r.z+e>Ce.HALF_DEPTH||r.y+e>Ce.WALL_HEIGHT}function ua(r,e,t,n,i=Ce.OBSTACLES){let s=!1,a=!1,o=!1;const c=-12+n,l=Ce.HALF_WIDTH-n,h=-12+n,u=Ce.HALF_DEPTH-n;r.x<c?(r.x=c,e.x<0&&(e.x=0),o=!0):r.x>l&&(r.x=l,e.x>0&&(e.x=0),o=!0),r.z<h?(r.z=h,e.z<0&&(e.z=0),o=!0):r.z>u&&(r.z=u,e.z>0&&(e.z=0),o=!0);const d=Ce.WALL_HEIGHT-Je.ROBO_HEIGHT;r.y>d&&(r.y=d,e.y>0&&(e.y=0));for(const f of i){const g=f.width*.5,_=f.depth*.5,m=Ge(r.x,f.x-g,f.x+g),p=Ge(r.z,f.z-_,f.z+_),v=r.x-m,M=r.z-p,x=v*v+M*M;if(!(x>=n*n)){if(t>=f.height-Je.STEP_UP_TOLERANCE&&r.y<=f.height+Je.GROUND_SNAP_EPSILON&&e.y<=0){r.y=f.height,e.y=0,s=!0,a=!0;continue}if(r.y<f.height-Je.GROUND_SNAP_EPSILON){const b=Math.sqrt(x);if(b>De.EPSILON){const T=n-b,R=v/b,C=M/b;r.x+=R*T,r.z+=C*T;const E=e.x*R+e.z*C;E<0&&(e.x-=E*R,e.z-=E*C)}else{const T=Math.abs(r.x-(f.x-g)),R=Math.abs(f.x+g-r.x),C=Math.abs(r.z-(f.z-_)),E=Math.abs(f.z+_-r.z),S=Math.min(T,R,C,E);S===T?(r.x=f.x-g-n,e.x>0&&(e.x=0)):S===R?(r.x=f.x+g+n,e.x<0&&(e.x=0)):S===C?(r.z=f.z-_-n,e.z>0&&(e.z=0)):(r.z=f.z+_+n,e.z<0&&(e.z=0))}o=!0}}}return r.y<=Ce.FLOOR_Y+Je.GROUND_SNAP_EPSILON&&e.y<=0&&(r.y=Ce.FLOOR_Y,e.y=0,s=!0),{grounded:s,onObstacle:a,hitWall:o}}function eh(r,e,t,n=Ce.OBSTACLES){for(const i of n){const s=i.width*.5+t,a=i.depth*.5+t;if(Math.abs(r-i.x)<=s&&Math.abs(e-i.z)<=a)return i}return null}function lu(r,e,t,n,i=Ce.OBSTACLES){for(let a=1;a<8;a++){const o=a/8,c=r+(t-r)*o,l=e+(n-e)*o;if(eh(c,l,.1,i)!==null)return!0}return!1}class hu{constructor(e){this.canvas=e,window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onBlur),this.canvas.addEventListener("mousedown",this.onMouseDown),window.addEventListener("mouseup",this.onMouseUp),this.canvas.addEventListener("contextmenu",t=>t.preventDefault()),window.addEventListener("gamepadconnected",t=>{this.gamepadConnected=!0,this.activeGamepadName=t.gamepad.id}),window.addEventListener("gamepaddisconnected",()=>{this.refreshGamepadConnection()})}keysDown=new Set;mouseButtonsDown=new Set;deadzone=Ht.DEFAULT_DEADZONE;pendingJump=!1;pendingDash=!1;pendingGun=!1;pendingBomb=!1;pendingPod=!1;pendingPause=!1;pendingRematch=!1;prevGpJump=!1;prevGpDash=!1;prevGpGun=!1;prevGpBomb=!1;prevGpPod=!1;prevGpPause=!1;activeGamepadName="";gamepadConnected=!1;usingGamepad=!1;setDeadzone(e){this.deadzone=Ge(e,Ht.MIN_DEADZONE,Ht.MAX_DEADZONE)}getMeta(){return{gamepadConnected:this.gamepadConnected,gamepadName:this.activeGamepadName,usingGamepad:this.usingGamepad,deadzone:this.deadzone}}consumePausePressed(){const e=this.pendingPause;return this.pendingPause=!1,e}consumeRematchPressed(){const e=this.pendingRematch;return this.pendingRematch=!1,e}pollSystemButtons(){const e=this.getActiveGamepad();if(!e){this.prevGpPause=!1;return}const t=e.mapping==="standard"?Ht.STANDARD_BUTTONS.PAUSE:Ht.FALLBACK_BUTTONS.PAUSE,n=this.isButtonPressed(e,t);n&&!this.prevGpPause&&(this.pendingPause=!0),this.prevGpPause=n}sampleTickInput(){let e=0,t=0;if((this.keysDown.has("KeyA")||this.keysDown.has("ArrowLeft"))&&(e-=1),(this.keysDown.has("KeyD")||this.keysDown.has("ArrowRight"))&&(e+=1),(this.keysDown.has("KeyW")||this.keysDown.has("ArrowUp"))&&(t-=1),(this.keysDown.has("KeyS")||this.keysDown.has("ArrowDown"))&&(t+=1),it(e,t)>1){const h=it(e,t);e/=h,t/=h}let n=this.keysDown.has("KeyJ")||this.keysDown.has("KeyZ")||this.keysDown.has("KeyU")||this.mouseButtonsDown.has(0),i=this.pendingJump,s=this.pendingDash,a=this.pendingGun,o=this.pendingBomb,c=this.pendingPod;this.pendingJump=!1,this.pendingDash=!1,this.pendingGun=!1,this.pendingBomb=!1,this.pendingPod=!1;const l=this.getActiveGamepad();if(l){const h=this.readStickWithDeadzone(l);it(h.x,h.z)>De.EPSILON&&(e=h.x,t=h.z,this.usingGamepad=!0);const u=this.readGamepadButtons(l);u.jump&&!this.prevGpJump&&(i=!0,this.usingGamepad=!0),u.dash&&!this.prevGpDash&&(s=!0,this.usingGamepad=!0),u.gun&&!this.prevGpGun&&(a=!0,this.usingGamepad=!0),u.gun&&(n=!0),u.bomb&&!this.prevGpBomb&&(o=!0,this.usingGamepad=!0),u.pod&&!this.prevGpPod&&(c=!0,this.usingGamepad=!0),u.pause&&!this.prevGpPause&&(this.pendingPause=!0),this.prevGpJump=u.jump,this.prevGpDash=u.dash,this.prevGpGun=u.gun,this.prevGpBomb=u.bomb,this.prevGpPod=u.pod,this.prevGpPause=u.pause}else this.prevGpJump=!1,this.prevGpDash=!1,this.prevGpGun=!1,this.prevGpBomb=!1,this.prevGpPod=!1,this.prevGpPause=!1;return{moveX:e,moveZ:t,jumpPressed:i,dashPressed:s,gunPressed:a,gunHeld:n,bombPressed:o,podPressed:c}}getActiveGamepad(){if(typeof navigator>"u"||!navigator.getGamepads)return null;const e=navigator.getGamepads();for(const t of e)if(t&&t.connected)return this.gamepadConnected=!0,this.activeGamepadName=t.id,t;return this.gamepadConnected=!1,this.activeGamepadName="",null}refreshGamepadConnection(){this.getActiveGamepad()}readStickWithDeadzone(e){let t=e.axes[0]??0,n=e.axes[1]??0;if(e.mapping==="standard"){const a=Ht.STANDARD_BUTTONS;this.isButtonPressed(e,a.DPAD_LEFT)&&(t=-1),this.isButtonPressed(e,a.DPAD_RIGHT)&&(t=1),this.isButtonPressed(e,a.DPAD_UP)&&(n=-1),this.isButtonPressed(e,a.DPAD_DOWN)&&(n=1)}else if(e.axes.length>=8){const a=e.axes[6]??0,o=e.axes[7]??0;Math.abs(a)>Ht.DPAD_AXIS_THRESHOLD&&(t=Math.sign(a)),Math.abs(o)>Ht.DPAD_AXIS_THRESHOLD&&(n=Math.sign(o))}const i=it(t,n);if(i<this.deadzone)return{x:0,z:0};const s=Ge((i-this.deadzone)/(1-this.deadzone),0,1);return{x:t/i*s,z:n/i*s}}readGamepadButtons(e){if(e.mapping==="standard"){const s=Ht.STANDARD_BUTTONS;return{jump:this.isButtonPressed(e,s.JUMP),dash:this.isButtonPressed(e,s.DASH_PRIMARY)||this.isButtonPressed(e,s.DASH_ALT),gun:this.isButtonPressed(e,s.GUN)||this.isButtonPressed(e,s.GUN_ALT),bomb:this.isButtonPressed(e,s.BOMB)||this.isButtonPressed(e,s.BOMB_ALT),pod:this.isButtonPressed(e,s.POD),pause:this.isButtonPressed(e,s.PAUSE)}}const t=Ht.FALLBACK_BUTTONS,n=e.axes.length>4?(e.axes[4]+1)*.5:0,i=e.axes.length>5?(e.axes[5]+1)*.5:0;return{jump:this.isButtonPressed(e,t.JUMP),dash:this.isButtonPressed(e,t.DASH_PRIMARY)||n>=Ht.TRIGGER_THRESHOLD,gun:this.isButtonPressed(e,t.GUN)||i>=Ht.TRIGGER_THRESHOLD,bomb:this.isButtonPressed(e,t.BOMB)||this.isButtonPressed(e,t.BOMB_ALT),pod:this.isButtonPressed(e,t.POD),pause:this.isButtonPressed(e,t.PAUSE)}}isButtonPressed(e,t){const n=e.buttons[t];return n?n.pressed||n.value>=Ht.TRIGGER_THRESHOLD:!1}onKeyDown=e=>{(e.code==="Space"||e.code==="ArrowUp"||e.code==="ArrowDown"||e.code==="ArrowLeft"||e.code==="ArrowRight")&&e.preventDefault();const t=this.keysDown.has(e.code);this.keysDown.add(e.code),this.usingGamepad=!1,!t&&(e.code==="Space"&&(this.pendingJump=!0),(e.code==="ShiftLeft"||e.code==="ShiftRight")&&(this.pendingDash=!0),(e.code==="KeyJ"||e.code==="KeyZ"||e.code==="KeyU")&&(this.pendingGun=!0),(e.code==="KeyK"||e.code==="KeyX"||e.code==="KeyI")&&(this.pendingBomb=!0),(e.code==="KeyL"||e.code==="KeyE"||e.code==="KeyC"||e.code==="KeyO")&&(this.pendingPod=!0),(e.code==="Escape"||e.code==="KeyP")&&(this.pendingPause=!0),e.code==="KeyR"&&(this.pendingRematch=!0))};onKeyUp=e=>{this.keysDown.delete(e.code)};onMouseDown=e=>{this.mouseButtonsDown.add(e.button),this.usingGamepad=!1,e.button===0&&(this.pendingGun=!0),e.button===2&&(this.pendingBomb=!0)};onMouseUp=e=>{this.mouseButtonsDown.delete(e.button)};onBlur=()=>{this.keysDown.clear(),this.mouseButtonsDown.clear()}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const jo="172",uu=0,Rc=1,du=2,th=1,fu=2,Vn=3,Jn=0,Wt=1,Rt=2,ui=0,os=1,ut=2,wc=3,bc=4,pu=5,wi=100,mu=101,gu=102,_u=103,xu=104,vu=200,Su=201,Mu=202,Eu=203,so=204,ro=205,yu=206,Au=207,Tu=208,Ru=209,wu=210,bu=211,Cu=212,Lu=213,Iu=214,ao=0,oo=1,co=2,ds=3,lo=4,ho=5,uo=6,fo=7,nh=0,Pu=1,Du=2,di=0,Nu=1,Ou=2,Fu=3,ih=4,Uu=5,Bu=6,ku=7,Cc="attached",zu="detached",sh=300,fs=301,ps=302,po=303,mo=304,ia=306,Tn=1e3,Kn=1001,jr=1002,Qt=1003,rh=1004,Gs=1005,on=1006,Hr=1007,qn=1008,$n=1009,ah=1010,oh=1011,qs=1012,Jo=1013,Pi=1014,En=1015,tr=1016,$o=1017,Qo=1018,ms=1020,ch=35902,lh=1021,hh=1022,pn=1023,uh=1024,dh=1025,cs=1026,gs=1027,ec=1028,tc=1029,fh=1030,nc=1031,ic=1033,Vr=33776,Wr=33777,Xr=33778,Yr=33779,go=35840,_o=35841,xo=35842,vo=35843,So=36196,Mo=37492,Eo=37496,yo=37808,Ao=37809,To=37810,Ro=37811,wo=37812,bo=37813,Co=37814,Lo=37815,Io=37816,Po=37817,Do=37818,No=37819,Oo=37820,Fo=37821,Kr=36492,Uo=36494,Bo=36495,ph=36283,ko=36284,zo=36285,Go=36286,Zs=2300,js=2301,da=2302,Lc=2400,Ic=2401,Pc=2402,Gu=2500,Hu=0,mh=1,Ho=2,Vu=3200,Wu=3201,gh=0,Xu=1,oi="",It="srgb",en="srgb-linear",Jr="linear",xt="srgb",Fi=7680,Dc=519,Yu=512,Ku=513,qu=514,_h=515,Zu=516,ju=517,Ju=518,$u=519,Vo=35044,Qu=35048,Nc="300 es",Zn=2e3,$r=2001;class Es{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}}const Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Oc=1234567;const ls=Math.PI/180,_s=180/Math.PI;function yn(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yt[r&255]+Yt[r>>8&255]+Yt[r>>16&255]+Yt[r>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]).toLowerCase()}function je(r,e,t){return Math.max(e,Math.min(t,r))}function sc(r,e){return(r%e+e)%e}function ed(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function td(r,e,t){return r!==e?(t-r)/(e-r):0}function Vs(r,e,t){return(1-t)*r+t*e}function nd(r,e,t,n){return Vs(r,e,1-Math.exp(-t*n))}function id(r,e=1){return e-Math.abs(sc(r,e*2)-e)}function sd(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function rd(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function ad(r,e){return r+Math.floor(Math.random()*(e-r+1))}function od(r,e){return r+Math.random()*(e-r)}function cd(r){return r*(.5-Math.random())}function ld(r){r!==void 0&&(Oc=r);let e=Oc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function hd(r){return r*ls}function ud(r){return r*_s}function dd(r){return(r&r-1)===0&&r!==0}function fd(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function pd(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function md(r,e,t,n,i){const s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),f=s((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":r.set(o*h,c*u,c*d,o*l);break;case"YZY":r.set(c*d,o*h,c*u,o*l);break;case"ZXZ":r.set(c*u,c*d,o*h,o*l);break;case"XZX":r.set(o*h,c*g,c*f,o*l);break;case"YXY":r.set(c*f,o*h,c*g,o*l);break;case"ZYZ":r.set(c*g,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Mn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function gt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const gd={DEG2RAD:ls,RAD2DEG:_s,generateUUID:yn,clamp:je,euclideanModulo:sc,mapLinear:ed,inverseLerp:td,lerp:Vs,damp:nd,pingpong:id,smoothstep:sd,smootherstep:rd,randInt:ad,randFloat:od,randFloatSpread:cd,seededRandom:ld,degToRad:hd,radToDeg:ud,isPowerOfTwo:dd,ceilPowerOfTwo:fd,floorPowerOfTwo:pd,setQuaternionFromProperEuler:md,normalize:gt,denormalize:Mn};class le{constructor(e=0,t=0){le.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ye{constructor(e,t,n,i,s,a,o,c,l){Ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l)}set(e,t,n,i,s,a,o,c,l){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],v=i[1],M=i[4],x=i[7],b=i[2],T=i[5],R=i[8];return s[0]=a*_+o*v+c*b,s[3]=a*m+o*M+c*T,s[6]=a*p+o*x+c*R,s[1]=l*_+h*v+u*b,s[4]=l*m+h*M+u*T,s[7]=l*p+h*x+u*R,s[2]=d*_+f*v+g*b,s[5]=d*m+f*M+g*T,s[8]=d*p+f*x+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*s*h+n*o*c+i*s*l-i*a*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*s,f=l*s-a*c,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=u*_,e[1]=(i*l-h*n)*_,e[2]=(o*n-i*a)*_,e[3]=d*_,e[4]=(h*t-i*c)*_,e[5]=(i*s-o*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(fa.makeScale(e,t)),this}rotate(e){return this.premultiply(fa.makeRotation(-e)),this}translate(e,t){return this.premultiply(fa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const fa=new Ye;function xh(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Js(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function _d(){const r=Js("canvas");return r.style.display="block",r}const Fc={};function ns(r){r in Fc||(Fc[r]=!0,console.warn(r))}function xd(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function vd(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Sd(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Uc=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bc=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Md(){const r={enabled:!0,workingColorSpace:en,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===xt&&(i.r=jn(i.r),i.g=jn(i.g),i.b=jn(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xt&&(i.r=hs(i.r),i.g=hs(i.g),i.b=hs(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===oi?Jr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[en]:{primaries:e,whitePoint:n,transfer:Jr,toXYZ:Uc,fromXYZ:Bc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:Uc,fromXYZ:Bc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),r}const rt=Md();function jn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function hs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Ui;class Ed{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ui===void 0&&(Ui=Js("canvas")),Ui.width=e.width,Ui.height=e.height;const n=Ui.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ui}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Js("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=jn(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(jn(t[n]/255)*255):t[n]=jn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let yd=0;class vh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=yn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(pa(i[a].image)):s.push(pa(i[a]))}else s=pa(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function pa(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ed.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ad=0;class Ft extends Es{constructor(e=Ft.DEFAULT_IMAGE,t=Ft.DEFAULT_MAPPING,n=Kn,i=Kn,s=on,a=qn,o=pn,c=$n,l=Ft.DEFAULT_ANISOTROPY,h=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=yn(),this.name="",this.source=new vh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Tn:e.x=e.x-Math.floor(e.x);break;case Kn:e.x=e.x<0?0:1;break;case jr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Tn:e.y=e.y-Math.floor(e.y);break;case Kn:e.y=e.y<0?0:1;break;case jr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=sh;Ft.DEFAULT_ANISOTROPY=1;class dt{constructor(e=0,t=0,n=0,i=1){dt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(l+1)/2,x=(f+1)/2,b=(p+1)/2,T=(h+d)/4,R=(u+_)/4,C=(g+m)/4;return M>x&&M>b?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=T/n,s=R/n):x>b?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=T/i,s=C/i):b<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(b),n=R/s,i=C/s),this.set(n,i,s,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Td extends Es{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Ft(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new vh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Di extends Td{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Sh extends Ft{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Rd extends Ft{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pi{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const d=s[a+0],f=s[a+1],g=s[a+2],_=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||c!==d||l!==f||h!==g){let m=1-o;const p=c*d+l*f+h*g+u*_,v=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const b=Math.sqrt(M),T=Math.atan2(b,p*v);m=Math.sin(m*T)/b,o=Math.sin(o*T)/b}const x=o*v;if(c=c*m+d*x,l=l*m+f*x,h=h*m+g*x,u=u*m+_*x,m===1-o){const b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[a],d=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-o*f,e[t+2]=l*g+h*f+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(s/2),d=c(n/2),f=c(i/2),g=c(s/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(a-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+l)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(s-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-s*c,this._y=i*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,s=this._z,a=this._w;let o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,n=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-s*u,this.z=i+c*u+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-s*o,this.y=s*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ma.copy(this).projectOnVector(e),this.sub(ma)}reflect(e){return this.sub(ma.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ma=new L,kc=new pi;class Qn{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=_n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,_n):_n.fromBufferAttribute(s,a),_n.applyMatrix4(e.matrixWorld),this.expandByPoint(_n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),or.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),or.copy(n.boundingBox)),or.applyMatrix4(e.matrixWorld),this.union(or)}const i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_n),_n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cs),cr.subVectors(this.max,Cs),Bi.subVectors(e.a,Cs),ki.subVectors(e.b,Cs),zi.subVectors(e.c,Cs),ei.subVectors(ki,Bi),ti.subVectors(zi,ki),xi.subVectors(Bi,zi);let t=[0,-ei.z,ei.y,0,-ti.z,ti.y,0,-xi.z,xi.y,ei.z,0,-ei.x,ti.z,0,-ti.x,xi.z,0,-xi.x,-ei.y,ei.x,0,-ti.y,ti.x,0,-xi.y,xi.x,0];return!ga(t,Bi,ki,zi,cr)||(t=[1,0,0,0,1,0,0,0,1],!ga(t,Bi,ki,zi,cr))?!1:(lr.crossVectors(ei,ti),t=[lr.x,lr.y,lr.z],ga(t,Bi,ki,zi,cr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Un),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Un=[new L,new L,new L,new L,new L,new L,new L,new L],_n=new L,or=new Qn,Bi=new L,ki=new L,zi=new L,ei=new L,ti=new L,xi=new L,Cs=new L,cr=new L,lr=new L,vi=new L;function ga(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){vi.fromArray(r,s);const o=i.x*Math.abs(vi.x)+i.y*Math.abs(vi.y)+i.z*Math.abs(vi.z),c=e.dot(vi),l=t.dot(vi),h=n.dot(vi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const wd=new Qn,Ls=new L,_a=new L;class Pn{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):wd.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ls.subVectors(e,this.center);const t=Ls.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ls,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_a.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ls.copy(e.center).add(_a)),this.expandByPoint(Ls.copy(e.center).sub(_a))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Bn=new L,xa=new L,hr=new L,ni=new L,va=new L,ur=new L,Sa=new L;class sa{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bn.copy(this.origin).addScaledVector(this.direction,t),Bn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){xa.copy(e).add(t).multiplyScalar(.5),hr.copy(t).sub(e).normalize(),ni.copy(this.origin).sub(xa);const s=e.distanceTo(t)*.5,a=-this.direction.dot(hr),o=ni.dot(this.direction),c=-ni.dot(hr),l=ni.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=s*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(xa).addScaledVector(hr,d),f}intersectSphere(e,t){Bn.subVectors(e.center,this.origin);const n=Bn.dot(this.direction),i=Bn.dot(Bn)-n*n,s=e.radius*e.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Bn)!==null}intersectTriangle(e,t,n,i,s){va.subVectors(t,e),ur.subVectors(n,e),Sa.crossVectors(va,ur);let a=this.direction.dot(Sa),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ni.subVectors(this.origin,e);const c=o*this.direction.dot(ur.crossVectors(ni,ur));if(c<0)return null;const l=o*this.direction.dot(va.cross(ni));if(l<0||c+l>a)return null;const h=-o*ni.dot(Sa);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class He{constructor(e,t,n,i,s,a,o,c,l,h,u,d,f,g,_,m){He.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l,h,u,d,f,g,_,m)}set(e,t,n,i,s,a,o,c,l,h,u,d,f,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new He().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Gi.setFromMatrixColumn(e,0).length(),s=1/Gi.setFromMatrixColumn(e,1).length(),a=1/Gi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const d=a*h,f=a*u,g=o*h,_=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-_*l,t[9]=-o*c,t[2]=_-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){const d=c*h,f=c*u,g=l*h,_=l*u;t[0]=d+_*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=_+d*o,t[10]=a*c}else if(e.order==="ZXY"){const d=c*h,f=c*u,g=l*h,_=l*u;t[0]=d-_*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const d=a*h,f=a*u,g=o*h,_=o*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const d=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){const d=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+_,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bd,e,Cd)}lookAt(e,t,n){const i=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),ii.crossVectors(n,sn),ii.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),ii.crossVectors(n,sn)),ii.normalize(),dr.crossVectors(sn,ii),i[0]=ii.x,i[4]=dr.x,i[8]=sn.x,i[1]=ii.y,i[5]=dr.y,i[9]=sn.y,i[2]=ii.z,i[6]=dr.z,i[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],v=n[3],M=n[7],x=n[11],b=n[15],T=i[0],R=i[4],C=i[8],E=i[12],S=i[1],I=i[5],B=i[9],U=i[13],V=i[2],j=i[6],W=i[10],J=i[14],k=i[3],H=i[7],te=i[11],ae=i[15];return s[0]=a*T+o*S+c*V+l*k,s[4]=a*R+o*I+c*j+l*H,s[8]=a*C+o*B+c*W+l*te,s[12]=a*E+o*U+c*J+l*ae,s[1]=h*T+u*S+d*V+f*k,s[5]=h*R+u*I+d*j+f*H,s[9]=h*C+u*B+d*W+f*te,s[13]=h*E+u*U+d*J+f*ae,s[2]=g*T+_*S+m*V+p*k,s[6]=g*R+_*I+m*j+p*H,s[10]=g*C+_*B+m*W+p*te,s[14]=g*E+_*U+m*J+p*ae,s[3]=v*T+M*S+x*V+b*k,s[7]=v*R+M*I+x*j+b*H,s[11]=v*C+M*B+x*W+b*te,s[15]=v*E+M*U+x*J+b*ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+s*c*u-i*l*u-s*o*d+n*l*d+i*o*f-n*c*f)+_*(+t*c*f-t*l*d+s*a*d-i*a*f+i*l*h-s*c*h)+m*(+t*l*u-t*o*f-s*a*u+n*a*f+s*o*h-n*l*h)+p*(-i*o*h-t*c*u+t*o*d+i*a*u-n*a*d+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],v=u*m*l-_*d*l+_*c*f-o*m*f-u*c*p+o*d*p,M=g*d*l-h*m*l-g*c*f+a*m*f+h*c*p-a*d*p,x=h*_*l-g*u*l+g*o*f-a*_*f-h*o*p+a*u*p,b=g*u*c-h*_*c-g*o*d+a*_*d+h*o*m-a*u*m,T=t*v+n*M+i*x+s*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/T;return e[0]=v*R,e[1]=(_*d*s-u*m*s-_*i*f+n*m*f+u*i*p-n*d*p)*R,e[2]=(o*m*s-_*c*s+_*i*l-n*m*l-o*i*p+n*c*p)*R,e[3]=(u*c*s-o*d*s-u*i*l+n*d*l+o*i*f-n*c*f)*R,e[4]=M*R,e[5]=(h*m*s-g*d*s+g*i*f-t*m*f-h*i*p+t*d*p)*R,e[6]=(g*c*s-a*m*s-g*i*l+t*m*l+a*i*p-t*c*p)*R,e[7]=(a*d*s-h*c*s+h*i*l-t*d*l-a*i*f+t*c*f)*R,e[8]=x*R,e[9]=(g*u*s-h*_*s-g*n*f+t*_*f+h*n*p-t*u*p)*R,e[10]=(a*_*s-g*o*s+g*n*l-t*_*l-a*n*p+t*o*p)*R,e[11]=(h*o*s-a*u*s-h*n*l+t*u*l+a*n*f-t*o*f)*R,e[12]=b*R,e[13]=(h*_*i-g*u*i+g*n*d-t*_*d-h*n*m+t*u*m)*R,e[14]=(g*o*i-a*_*i-g*n*c+t*_*c+a*n*m-t*o*m)*R,e[15]=(a*u*i-h*o*i+h*n*c-t*u*c-a*n*d+t*o*d)*R,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,u=o+o,d=s*l,f=s*h,g=s*u,_=a*h,m=a*u,p=o*u,v=c*l,M=c*h,x=c*u,b=n.x,T=n.y,R=n.z;return i[0]=(1-(_+p))*b,i[1]=(f+x)*b,i[2]=(g-M)*b,i[3]=0,i[4]=(f-x)*T,i[5]=(1-(d+p))*T,i[6]=(m+v)*T,i[7]=0,i[8]=(g+M)*R,i[9]=(m-v)*R,i[10]=(1-(d+_))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=Gi.set(i[0],i[1],i[2]).length();const a=Gi.set(i[4],i[5],i[6]).length(),o=Gi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],xn.copy(this);const l=1/s,h=1/a,u=1/o;return xn.elements[0]*=l,xn.elements[1]*=l,xn.elements[2]*=l,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=u,xn.elements[9]*=u,xn.elements[10]*=u,t.setFromRotationMatrix(xn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=Zn){const c=this.elements,l=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i);let f,g;if(o===Zn)f=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===$r)f=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=Zn){const c=this.elements,l=1/(t-e),h=1/(n-i),u=1/(a-s),d=(t+e)*l,f=(n+i)*h;let g,_;if(o===Zn)g=(a+s)*u,_=-2*u;else if(o===$r)g=s*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Gi=new L,xn=new He,bd=new L(0,0,0),Cd=new L(1,1,1),ii=new L,dr=new L,sn=new L,zc=new He,Gc=new pi;class In{constructor(e=0,t=0,n=0,i=In.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gc.setFromEuler(this),this.setFromQuaternion(Gc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}In.DEFAULT_ORDER="XYZ";class Mh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ld=0;const Hc=new L,Hi=new pi,kn=new He,fr=new L,Is=new L,Id=new L,Pd=new pi,Vc=new L(1,0,0),Wc=new L(0,1,0),Xc=new L(0,0,1),Yc={type:"added"},Dd={type:"removed"},Vi={type:"childadded",child:null},Ma={type:"childremoved",child:null};class Et extends Es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Et.DEFAULT_UP.clone();const e=new L,t=new In,n=new pi,i=new L(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new He},normalMatrix:{value:new Ye}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=Et.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hi.setFromAxisAngle(e,t),this.quaternion.multiply(Hi),this}rotateOnWorldAxis(e,t){return Hi.setFromAxisAngle(e,t),this.quaternion.premultiply(Hi),this}rotateX(e){return this.rotateOnAxis(Vc,e)}rotateY(e){return this.rotateOnAxis(Wc,e)}rotateZ(e){return this.rotateOnAxis(Xc,e)}translateOnAxis(e,t){return Hc.copy(e).applyQuaternion(this.quaternion),this.position.add(Hc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vc,e)}translateY(e){return this.translateOnAxis(Wc,e)}translateZ(e){return this.translateOnAxis(Xc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fr.copy(e):fr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(Is,fr,this.up):kn.lookAt(fr,Is,this.up),this.quaternion.setFromRotationMatrix(kn),i&&(kn.extractRotation(i.matrixWorld),Hi.setFromRotationMatrix(kn),this.quaternion.premultiply(Hi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yc),Vi.child=e,this.dispatchEvent(Vi),Vi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dd),Ma.child=e,this.dispatchEvent(Ma),Ma.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yc),Vi.child=e,this.dispatchEvent(Vi),Vi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,e,Id),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,Pd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(s(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}Et.DEFAULT_UP=new L(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const vn=new L,zn=new L,Ea=new L,Gn=new L,Wi=new L,Xi=new L,Kc=new L,ya=new L,Aa=new L,Ta=new L,Ra=new dt,wa=new dt,ba=new dt;class an{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),vn.subVectors(e,t),i.cross(vn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){vn.subVectors(i,t),zn.subVectors(n,t),Ea.subVectors(e,t);const a=vn.dot(vn),o=vn.dot(zn),c=vn.dot(Ea),l=zn.dot(zn),h=zn.dot(Ea),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(e,t,n,i,s,a,o,c){return this.getBarycoord(e,t,n,i,Gn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Gn.x),c.addScaledVector(a,Gn.y),c.addScaledVector(o,Gn.z),c)}static getInterpolatedAttribute(e,t,n,i,s,a){return Ra.setScalar(0),wa.setScalar(0),ba.setScalar(0),Ra.fromBufferAttribute(e,t),wa.fromBufferAttribute(e,n),ba.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Ra,s.x),a.addScaledVector(wa,s.y),a.addScaledVector(ba,s.z),a}static isFrontFacing(e,t,n,i){return vn.subVectors(n,t),zn.subVectors(e,t),vn.cross(zn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),vn.cross(zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return an.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return an.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return an.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return an.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return an.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let a,o;Wi.subVectors(i,n),Xi.subVectors(s,n),ya.subVectors(e,n);const c=Wi.dot(ya),l=Xi.dot(ya);if(c<=0&&l<=0)return t.copy(n);Aa.subVectors(e,i);const h=Wi.dot(Aa),u=Xi.dot(Aa);if(h>=0&&u<=h)return t.copy(i);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Wi,a);Ta.subVectors(e,s);const f=Wi.dot(Ta),g=Xi.dot(Ta);if(g>=0&&f<=g)return t.copy(s);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Xi,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Kc.subVectors(s,i),o=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(Kc,o);const p=1/(m+_+d);return a=_*p,o=d*p,t.copy(n).addScaledVector(Wi,a).addScaledVector(Xi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},pr={h:0,s:0,l:0};function Ca(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class Le{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=rt.workingColorSpace){if(e=sc(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Ca(a,s,e+1/3),this.g=Ca(a,s,e),this.b=Ca(a,s,e-1/3)}return rt.toWorkingColorSpace(this,i),this}setStyle(e,t=It){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){const n=Eh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=jn(e.r),this.g=jn(e.g),this.b=jn(e.b),this}copyLinearToSRGB(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return rt.fromWorkingColorSpace(Kt.copy(this),e),Math.round(je(Kt.r*255,0,255))*65536+Math.round(je(Kt.g*255,0,255))*256+Math.round(je(Kt.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.fromWorkingColorSpace(Kt.copy(this),t);const n=Kt.r,i=Kt.g,s=Kt.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.fromWorkingColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=It){rt.fromWorkingColorSpace(Kt.copy(this),e);const t=Kt.r,n=Kt.g,i=Kt.b;return e!==It?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(si),this.setHSL(si.h+e,si.s+t,si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(si),e.getHSL(pr);const n=Vs(si.h,pr.h,t),i=Vs(si.s,pr.s,t),s=Vs(si.l,pr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Kt=new Le;Le.NAMES=Eh;let Nd=0;class An extends Es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=yn(),this.name="",this.type="Material",this.blending=os,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=so,this.blendDst=ro,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fi,this.stencilZFail=Fi,this.stencilZPass=Fi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(n.blending=this.blending),this.side!==Jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==so&&(n.blendSrc=this.blendSrc),this.blendDst!==ro&&(n.blendDst=this.blendDst),this.blendEquation!==wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(t){const s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Pe extends An{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Nt=new L,mr=new le;class Zt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vo,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mr.fromBufferAttribute(this,t),mr.applyMatrix3(e),this.setXY(t,mr.x,mr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Mn(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Mn(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Mn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Mn(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array),s=gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Vo&&(e.usage=this.usage),e}}class yh extends Zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Ah extends Zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class at extends Zt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Od=0;const hn=new He,La=new Et,Yi=new L,rn=new Qn,Ps=new Qn,kt=new L;class Pt extends Es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xh(e)?Ah:yh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ye().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hn.makeRotationFromQuaternion(e),this.applyMatrix4(hn),this}rotateX(e){return hn.makeRotationX(e),this.applyMatrix4(hn),this}rotateY(e){return hn.makeRotationY(e),this.applyMatrix4(hn),this}rotateZ(e){return hn.makeRotationZ(e),this.applyMatrix4(hn),this}translate(e,t,n){return hn.makeTranslation(e,t,n),this.applyMatrix4(hn),this}scale(e,t,n){return hn.makeScale(e,t,n),this.applyMatrix4(hn),this}lookAt(e){return La.lookAt(e),La.updateMatrix(),this.applyMatrix4(La.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new at(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];rn.setFromBufferAttribute(s),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if(rn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Ps.setFromBufferAttribute(o),this.morphTargetsRelative?(kt.addVectors(rn.min,Ps.min),rn.expandByPoint(kt),kt.addVectors(rn.max,Ps.max),rn.expandByPoint(kt)):(rn.expandByPoint(Ps.min),rn.expandByPoint(Ps.max))}rn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)kt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(kt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)kt.fromBufferAttribute(o,l),c&&(Yi.fromBufferAttribute(e,l),kt.add(Yi)),i=Math.max(i,n.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<n.count;C++)o[C]=new L,c[C]=new L;const l=new L,h=new L,u=new L,d=new le,f=new le,g=new le,_=new L,m=new L;function p(C,E,S){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,S),d.fromBufferAttribute(s,C),f.fromBufferAttribute(s,E),g.fromBufferAttribute(s,S),h.sub(l),u.sub(l),f.sub(d),g.sub(d);const I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),o[C].add(_),o[E].add(_),o[S].add(_),c[C].add(m),c[E].add(m),c[S].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let C=0,E=v.length;C<E;++C){const S=v[C],I=S.start,B=S.count;for(let U=I,V=I+B;U<V;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const M=new L,x=new L,b=new L,T=new L;function R(C){b.fromBufferAttribute(i,C),T.copy(b);const E=o[C];M.copy(E),M.sub(b.multiplyScalar(b.dot(E))).normalize(),x.crossVectors(T,E);const I=x.dot(c[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,I)}for(let C=0,E=v.length;C<E;++C){const S=v[C],I=S.start,B=S.count;for(let U=I,V=I+B;U<V;U+=3)R(e.getX(U+0)),R(e.getX(U+1)),R(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new L,s=new L,a=new L,o=new L,c=new L,l=new L,h=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new Zt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Pt,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=e(c,n);t.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(t))}const s=e.morphAttributes;for(const l in s){const h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const qc=new He,Si=new sa,gr=new Pn,Zc=new L,_r=new L,xr=new L,vr=new L,Ia=new L,Sr=new L,jc=new L,Mr=new L;class re extends Et{constructor(e=new Pt,t=new Pe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(s&&o){Sr.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=o[c],u=s[c];h!==0&&(Ia.fromBufferAttribute(u,e),a?Sr.addScaledVector(Ia,h):Sr.addScaledVector(Ia.sub(t),h))}t.add(Sr)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gr.copy(n.boundingSphere),gr.applyMatrix4(s),Si.copy(e.ray).recast(e.near),!(gr.containsPoint(Si.origin)===!1&&(Si.intersectSphere(gr,Zc)===null||Si.origin.distanceToSquared(Zc)>(e.far-e.near)**2))&&(qc.copy(s).invert(),Si.copy(e.ray).applyMatrix4(qc),!(n.boundingBox!==null&&Si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Si)))}_computeIntersections(e,t,n){let i;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=v,b=M;x<b;x+=3){const T=o.getX(x),R=o.getX(x+1),C=o.getX(x+2);i=Er(this,p,e,n,l,h,u,T,R,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const v=o.getX(m),M=o.getX(m+1),x=o.getX(m+2);i=Er(this,a,e,n,l,h,u,v,M,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let x=v,b=M;x<b;x+=3){const T=x,R=x+1,C=x+2;i=Er(this,p,e,n,l,h,u,T,R,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const v=m,M=m+1,x=m+2;i=Er(this,a,e,n,l,h,u,v,M,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function Fd(r,e,t,n,i,s,a,o){let c;if(e.side===Wt?c=n.intersectTriangle(a,s,i,!0,o):c=n.intersectTriangle(i,s,a,e.side===Jn,o),c===null)return null;Mr.copy(o),Mr.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(Mr);return l<t.near||l>t.far?null:{distance:l,point:Mr.clone(),object:r}}function Er(r,e,t,n,i,s,a,o,c,l){r.getVertexPosition(o,_r),r.getVertexPosition(c,xr),r.getVertexPosition(l,vr);const h=Fd(r,e,t,n,_r,xr,vr,jc);if(h){const u=new L;an.getBarycoord(jc,_r,xr,vr,u),i&&(h.uv=an.getInterpolatedAttribute(i,o,c,l,u,new le)),s&&(h.uv1=an.getInterpolatedAttribute(s,o,c,l,u,new le)),a&&(h.normal=an.getInterpolatedAttribute(a,o,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new L,materialIndex:0};an.getNormal(_r,xr,vr,d.normal),h.face=d,h.barycoord=u}return h}class vt extends Pt{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(u,2));function g(_,m,p,v,M,x,b,T,R,C,E){const S=x/R,I=b/C,B=x/2,U=b/2,V=T/2,j=R+1,W=C+1;let J=0,k=0;const H=new L;for(let te=0;te<W;te++){const ae=te*I-U;for(let he=0;he<j;he++){const Ve=he*S-B;H[_]=Ve*v,H[m]=ae*M,H[p]=V,l.push(H.x,H.y,H.z),H[_]=0,H[m]=0,H[p]=T>0?1:-1,h.push(H.x,H.y,H.z),u.push(he/R),u.push(1-te/C),J+=1}}for(let te=0;te<C;te++)for(let ae=0;ae<R;ae++){const he=d+ae+j*te,Ve=d+ae+j*(te+1),K=d+(ae+1)+j*(te+1),ie=d+(ae+1)+j*te;c.push(he,Ve,ie),c.push(Ve,K,ie),k+=6}o.addGroup(f,k,E),f+=k,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function xs(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function $t(r){const e={};for(let t=0;t<r.length;t++){const n=xs(r[t]);for(const i in n)e[i]=n[i]}return e}function Ud(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Th(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}const Bd={clone:xs,merge:$t};var kd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fi extends An{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kd,this.fragmentShader=zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xs(e.uniforms),this.uniformsGroups=Ud(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Rh extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=Zn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ri=new L,Jc=new le,$c=new le;class qt extends Rh{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=_s*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ls*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _s*2*Math.atan(Math.tan(ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ri.x,ri.y).multiplyScalar(-e/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-e/ri.z)}getViewSize(e,t){return this.getViewBounds(e,Jc,$c),t.subVectors($c,Jc)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ls*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ki=-90,qi=1;class Gd extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new qt(Ki,qi,e,t);i.layers=this.layers,this.add(i);const s=new qt(Ki,qi,e,t);s.layers=this.layers,this.add(s);const a=new qt(Ki,qi,e,t);a.layers=this.layers,this.add(a);const o=new qt(Ki,qi,e,t);o.layers=this.layers,this.add(o);const c=new qt(Ki,qi,e,t);c.layers=this.layers,this.add(c);const l=new qt(Ki,qi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,c]=t;for(const l of t)this.remove(l);if(e===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===$r)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class wh extends Ft{constructor(e,t,n,i,s,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:fs,super(e,t,n,i,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Hd extends Di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new wh(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:on}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new vt(5,5,5),s=new fi({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:ui});s.uniforms.tEquirect.value=t;const a=new re(i,s),o=t.minFilter;return t.minFilter===qn&&(t.minFilter=on),new Gd(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}}class $s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Le(e),this.near=t,this.far=n}clone(){return new $s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class rc extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class bh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Vo,this.updateRanges=[],this.version=0,this.uuid=yn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Jt=new L;class Qs{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Mn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Mn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Mn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Mn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array),s=gt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Qs(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ss extends An{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Zi;const Ds=new L,ji=new L,Ji=new L,$i=new le,Ns=new le,Ch=new He,yr=new L,Os=new L,Ar=new L,Qc=new le,Pa=new le,el=new le;class is extends Et{constructor(e=new ss){if(super(),this.isSprite=!0,this.type="Sprite",Zi===void 0){Zi=new Pt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new bh(t,5);Zi.setIndex([0,1,2,0,2,3]),Zi.setAttribute("position",new Qs(n,3,0,!1)),Zi.setAttribute("uv",new Qs(n,2,3,!1))}this.geometry=Zi,this.material=e,this.center=new le(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ji.setFromMatrixScale(this.matrixWorld),Ch.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ji.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ji.multiplyScalar(-Ji.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const a=this.center;Tr(yr.set(-.5,-.5,0),Ji,a,ji,i,s),Tr(Os.set(.5,-.5,0),Ji,a,ji,i,s),Tr(Ar.set(.5,.5,0),Ji,a,ji,i,s),Qc.set(0,0),Pa.set(1,0),el.set(1,1);let o=e.ray.intersectTriangle(yr,Os,Ar,!1,Ds);if(o===null&&(Tr(Os.set(-.5,.5,0),Ji,a,ji,i,s),Pa.set(0,1),o=e.ray.intersectTriangle(yr,Ar,Os,!1,Ds),o===null))return;const c=e.ray.origin.distanceTo(Ds);c<e.near||c>e.far||t.push({distance:c,point:Ds.clone(),uv:an.getInterpolation(Ds,yr,Os,Ar,Qc,Pa,el,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Tr(r,e,t,n,i,s){$i.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(Ns.x=s*$i.x-i*$i.y,Ns.y=i*$i.x+s*$i.y):Ns.copy($i),r.copy(e),r.x+=Ns.x,r.y+=Ns.y,r.applyMatrix4(Ch)}const tl=new L,nl=new dt,il=new dt,Vd=new L,sl=new He,Rr=new L,Da=new Pn,rl=new He,Na=new sa;class Wd extends re{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Cc,this.bindMatrix=new He,this.bindMatrixInverse=new He,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Qn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Rr),this.boundingBox.expandByPoint(Rr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Pn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Rr),this.boundingSphere.expandByPoint(Rr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Da.copy(this.boundingSphere),Da.applyMatrix4(i),e.ray.intersectsSphere(Da)!==!1&&(rl.copy(i).invert(),Na.copy(e.ray).applyMatrix4(rl),!(this.boundingBox!==null&&Na.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Na)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new dt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Cc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===zu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;nl.fromBufferAttribute(i.attributes.skinIndex,e),il.fromBufferAttribute(i.attributes.skinWeight,e),tl.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const a=il.getComponent(s);if(a!==0){const o=nl.getComponent(s);sl.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Vd.copy(tl).applyMatrix4(sl),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Lh extends Et{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ih extends Ft{constructor(e=null,t=1,n=1,i,s,a,o,c,l=Qt,h=Qt,u,d){super(null,a,o,c,l,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const al=new He,Xd=new He;class ac{constructor(e=[],t=[]){this.uuid=yn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new He)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new He;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){const o=e[s]?e[s].matrixWorld:Xd;al.multiplyMatrices(o,t[s]),al.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new ac(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Ih(t,e,e,pn,En);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const s=e.bones[n];let a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Lh),this.bones.push(a),this.boneInverses.push(new He().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){const a=t[i];e.bones.push(a.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class Wo extends Zt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Qi=new He,ol=new He,wr=[],cl=new Qn,Yd=new He,Fs=new re,Us=new Pn;class Ph extends re{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Yd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qi),cl.copy(e.boundingBox).applyMatrix4(Qi),this.boundingBox.union(cl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qi),Us.copy(e.boundingSphere).applyMatrix4(Qi),this.boundingSphere.union(Us)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Fs.geometry=this.geometry,Fs.material=this.material,Fs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Us.copy(this.boundingSphere),Us.applyMatrix4(n),e.ray.intersectsSphere(Us)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Qi),ol.multiplyMatrices(n,Qi),Fs.matrixWorld=ol,Fs.raycast(e,wr);for(let a=0,o=wr.length;a<o;a++){const c=wr[a];c.instanceId=s,c.object=this,t.push(c)}wr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Wo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ih(new Float32Array(i*this.count),i,this.count,ec,En));const s=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Oa=new L,Kd=new L,qd=new Ye;class Ti{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Oa.subVectors(n,t).cross(Kd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Oa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||qd.getNormalMatrix(e),i=this.coplanarPoint(Oa).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Mi=new Pn,br=new L;class oc{constructor(e=new Ti,t=new Ti,n=new Ti,i=new Ti,s=new Ti,a=new Ti){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zn){const n=this.planes,i=e.elements,s=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],v=i[13],M=i[14],x=i[15];if(n[0].setComponents(c-s,d-l,m-f,x-p).normalize(),n[1].setComponents(c+s,d+l,m+f,x+p).normalize(),n[2].setComponents(c+a,d+h,m+g,x+v).normalize(),n[3].setComponents(c-a,d-h,m-g,x-v).normalize(),n[4].setComponents(c-o,d-u,m-_,x-M).normalize(),t===Zn)n[5].setComponents(c+o,d+u,m+_,x+M).normalize();else if(t===$r)n[5].setComponents(o,u,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(e){return Mi.center.set(0,0,0),Mi.radius=.7071067811865476,Mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(br.x=i.normal.x>0?e.max.x:e.min.x,br.y=i.normal.y>0?e.max.y:e.min.y,br.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(br)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Li extends An{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Qr=new L,ea=new L,ll=new He,Bs=new sa,Cr=new Pn,Fa=new L,hl=new L;class er extends Et{constructor(e=new Pt,t=new Li){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Qr.fromBufferAttribute(t,i-1),ea.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Qr.distanceTo(ea);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(i),Cr.radius+=s,e.ray.intersectsSphere(Cr)===!1)return;ll.copy(i).invert(),Bs.copy(e.ray).applyMatrix4(ll);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=l){const p=h.getX(_),v=h.getX(_+1),M=Lr(this,e,Bs,c,p,v);M&&t.push(M)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(f),p=Lr(this,e,Bs,c,_,m);p&&t.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=l){const p=Lr(this,e,Bs,c,_,_+1);p&&t.push(p)}if(this.isLineLoop){const _=Lr(this,e,Bs,c,g-1,f);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Lr(r,e,t,n,i,s){const a=r.geometry.attributes.position;if(Qr.fromBufferAttribute(a,i),ea.fromBufferAttribute(a,s),t.distanceSqToSegment(Qr,ea,Fa,hl)>n)return;Fa.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(Fa);if(!(c<e.near||c>e.far))return{distance:c,point:hl.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}const ul=new L,dl=new L;class Ws extends er{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)ul.fromBufferAttribute(t,i),dl.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ul.distanceTo(dl);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Zd extends er{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Dh extends An{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const fl=new He,Xo=new sa,Ir=new Pn,Pr=new L;class jd extends Et{constructor(e=new Pt,t=new Dh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(i),Ir.radius+=s,e.ray.intersectsSphere(Ir)===!1)return;fl.copy(i).invert(),Xo.copy(e.ray).applyMatrix4(fl);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,_=f;g<_;g++){const m=l.getX(g);Pr.fromBufferAttribute(u,m),pl(Pr,m,c,i,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,_=f;g<_;g++)Pr.fromBufferAttribute(u,g),pl(Pr,g,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function pl(r,e,t,n,i,s,a){const o=Xo.distanceSqToPoint(r);if(o<t){const c=new L;Xo.closestPointToPoint(r,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class lt extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}}class ra extends Ft{constructor(e,t,n,i,s,a,o,c,l){super(e,t,n,i,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Nh extends Ft{constructor(e,t,n,i,s,a,o,c,l,h=cs){if(h!==cs&&h!==gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===cs&&(n=Pi),n===void 0&&h===gs&&(n=ms),super(null,i,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Qt,this.minFilter=c!==void 0?c:Qt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Dn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const s=n.length;let a;t?a=t:a=e*n[s-1];let o=0,c=s-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(s-1);const h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);const a=this.getPoint(i),o=this.getPoint(s),c=t||(a.isVector2?new le:new L);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new L,i=[],s=[],a=[],o=new L,c=new He;for(let f=0;f<=e;f++){const g=f/e;i[f]=this.getTangentAt(g,new L)}s[0]=new L,a[0]=new L;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(je(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(je(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(i[g],f*g)),a[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class cc extends Dn{constructor(e=0,t=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new le){const n=t,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);const o=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Jd extends cc{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function lc(){let r=0,e=0,t=0,n=0;function i(s,a,o,c){r=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){i(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,u){let d=(a-s)/l-(o-s)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(s){const a=s*s,o=a*s;return r+e*s+t*a+n*o}}}const Dr=new L,Ua=new lc,Ba=new lc,ka=new lc;class $d extends Dn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){const n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%s]:(Dr.subVectors(i[0],i[1]).add(i[0]),l=Dr);const u=i[o%s],d=i[(o+1)%s];if(this.closed||o+2<s?h=i[(o+2)%s]:(Dr.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Dr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Ua.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,_,m),Ba.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,_,m),ka.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Ua.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Ba.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),ka.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Ua.calc(c),Ba.calc(c),ka.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ml(r,e,t,n,i){const s=(n-e)*.5,a=(i-t)*.5,o=r*r,c=r*o;return(2*t-2*n+s+a)*c+(-3*t+3*n-2*s-a)*o+s*r+t}function Qd(r,e){const t=1-r;return t*t*e}function ef(r,e){return 2*(1-r)*r*e}function tf(r,e){return r*r*e}function Xs(r,e,t,n){return Qd(r,e)+ef(r,t)+tf(r,n)}function nf(r,e){const t=1-r;return t*t*t*e}function sf(r,e){const t=1-r;return 3*t*t*r*e}function rf(r,e){return 3*(1-r)*r*r*e}function af(r,e){return r*r*r*e}function Ys(r,e,t,n,i){return nf(r,e)+sf(r,t)+rf(r,n)+af(r,i)}class Oh extends Dn{constructor(e=new le,t=new le,n=new le,i=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new le){const n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ys(e,i.x,s.x,a.x,o.x),Ys(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class of extends Dn{constructor(e=new L,t=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){const n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ys(e,i.x,s.x,a.x,o.x),Ys(e,i.y,s.y,a.y,o.y),Ys(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Fh extends Dn{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class cf extends Dn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Uh extends Dn{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){const n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Xs(e,i.x,s.x,a.x),Xs(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class lf extends Dn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){const n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Xs(e,i.x,s.x,a.x),Xs(e,i.y,s.y,a.y),Xs(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Bh extends Dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){const n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(ml(o,c.x,l.x,h.x,u.x),ml(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new le().fromArray(i))}return this}}var gl=Object.freeze({__proto__:null,ArcCurve:Jd,CatmullRomCurve3:$d,CubicBezierCurve:Oh,CubicBezierCurve3:of,EllipseCurve:cc,LineCurve:Fh,LineCurve3:cf,QuadraticBezierCurve:Uh,QuadraticBezierCurve3:lf,SplineCurve:Bh});class hf extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gl[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const a=i[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const a=s[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new gl[i.type]().fromJSON(i))}return this}}class uf extends hf{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Fh(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const s=new Uh(this.currentPoint.clone(),new le(e,t),new le(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){const o=new Oh(this.currentPoint.clone(),new le(e,t),new le(n,i),new le(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Bh(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,s,a,o,c),this}absellipse(e,t,n,i,s,a,o,c){const l=new cc(e,t,n,i,s,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class hc extends Pt{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=je(i,0,Math.PI*2);const s=[],a=[],o=[],c=[],l=[],h=1/t,u=new L,d=new le,f=new L,g=new L,_=new L;let m=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(g)}for(let v=0;v<=t;v++){const M=n+v*h*i,x=Math.sin(M),b=Math.cos(M);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*x,u.y=e[T].y,u.z=e[T].x*b,a.push(u.x,u.y,u.z),d.x=v/t,d.y=T/(e.length-1),o.push(d.x,d.y);const R=c[3*T+0]*x,C=c[3*T+1],E=c[3*T+0]*b;l.push(R,C,E)}}for(let v=0;v<t;v++)for(let M=0;M<e.length-1;M++){const x=M+v*e.length,b=x,T=x+e.length,R=x+e.length+1,C=x+1;s.push(b,T,C),s.push(R,C,T)}this.setIndex(s),this.setAttribute("position",new at(a,3)),this.setAttribute("uv",new at(o,2)),this.setAttribute("normal",new at(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hc(e.points,e.segments,e.phiStart,e.phiLength)}}class uc extends hc{constructor(e=1,t=1,n=4,i=8){const s=new uf;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new uc(e.radius,e.length,e.capSegments,e.radialSegments)}}class aa extends Pt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const s=[],a=[],o=[],c=[],l=new L,h=new le;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*i;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(o,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new aa(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ln extends Pt{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;v(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(f,2));function v(){const x=new L,b=new L;let T=0;const R=(t-e)/n;for(let C=0;C<=s;C++){const E=[],S=C/s,I=S*(t-e)+e;for(let B=0;B<=i;B++){const U=B/i,V=U*c+o,j=Math.sin(V),W=Math.cos(V);b.x=I*j,b.y=-S*n+m,b.z=I*W,u.push(b.x,b.y,b.z),x.set(j,R,W).normalize(),d.push(x.x,x.y,x.z),f.push(U,1-S),E.push(g++)}_.push(E)}for(let C=0;C<i;C++)for(let E=0;E<s;E++){const S=_[E][C],I=_[E+1][C],B=_[E+1][C+1],U=_[E][C+1];(e>0||E!==0)&&(h.push(S,I,U),T+=3),(t>0||E!==s-1)&&(h.push(I,B,U),T+=3)}l.addGroup(p,T,0),p+=T}function M(x){const b=g,T=new le,R=new L;let C=0;const E=x===!0?e:t,S=x===!0?1:-1;for(let B=1;B<=i;B++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),g++;const I=g;for(let B=0;B<=i;B++){const V=B/i*c+o,j=Math.cos(V),W=Math.sin(V);R.x=E*W,R.y=m*S,R.z=E*j,u.push(R.x,R.y,R.z),d.push(0,S,0),T.x=j*.5+.5,T.y=W*.5*S+.5,f.push(T.x,T.y),g++}for(let B=0;B<i;B++){const U=b+B,V=I+B;x===!0?h.push(V,V+1,U):h.push(V+1,V,U),C+=3}l.addGroup(p,C,x===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ln(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ta extends Ln{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new ta(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class nr extends Pt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const s=[],a=[];o(i),l(n),h(),this.setAttribute("position",new at(s,3)),this.setAttribute("normal",new at(s.slice(),3)),this.setAttribute("uv",new at(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const M=new L,x=new L,b=new L;for(let T=0;T<t.length;T+=3)f(t[T+0],M),f(t[T+1],x),f(t[T+2],b),c(M,x,b,v)}function c(v,M,x,b){const T=b+1,R=[];for(let C=0;C<=T;C++){R[C]=[];const E=v.clone().lerp(x,C/T),S=M.clone().lerp(x,C/T),I=T-C;for(let B=0;B<=I;B++)B===0&&C===T?R[C][B]=E:R[C][B]=E.clone().lerp(S,B/I)}for(let C=0;C<T;C++)for(let E=0;E<2*(T-C)-1;E++){const S=Math.floor(E/2);E%2===0?(d(R[C][S+1]),d(R[C+1][S]),d(R[C][S])):(d(R[C][S+1]),d(R[C+1][S+1]),d(R[C+1][S]))}}function l(v){const M=new L;for(let x=0;x<s.length;x+=3)M.x=s[x+0],M.y=s[x+1],M.z=s[x+2],M.normalize().multiplyScalar(v),s[x+0]=M.x,s[x+1]=M.y,s[x+2]=M.z}function h(){const v=new L;for(let M=0;M<s.length;M+=3){v.x=s[M+0],v.y=s[M+1],v.z=s[M+2];const x=m(v)/2/Math.PI+.5,b=p(v)/Math.PI+.5;a.push(x,1-b)}g(),u()}function u(){for(let v=0;v<a.length;v+=6){const M=a[v+0],x=a[v+2],b=a[v+4],T=Math.max(M,x,b),R=Math.min(M,x,b);T>.9&&R<.1&&(M<.2&&(a[v+0]+=1),x<.2&&(a[v+2]+=1),b<.2&&(a[v+4]+=1))}}function d(v){s.push(v.x,v.y,v.z)}function f(v,M){const x=v*3;M.x=e[x+0],M.y=e[x+1],M.z=e[x+2]}function g(){const v=new L,M=new L,x=new L,b=new L,T=new le,R=new le,C=new le;for(let E=0,S=0;E<s.length;E+=9,S+=6){v.set(s[E+0],s[E+1],s[E+2]),M.set(s[E+3],s[E+4],s[E+5]),x.set(s[E+6],s[E+7],s[E+8]),T.set(a[S+0],a[S+1]),R.set(a[S+2],a[S+3]),C.set(a[S+4],a[S+5]),b.copy(v).add(M).add(x).divideScalar(3);const I=m(b);_(T,S+0,v,I),_(R,S+2,M,I),_(C,S+4,x,I)}}function _(v,M,x,b){b<0&&v.x===1&&(a[M]=v.x-1),x.x===0&&x.z===0&&(a[M]=b/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nr(e.vertices,e.indices,e.radius,e.details)}}class dc extends nr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new dc(e.radius,e.detail)}}const Nr=new L,Or=new L,za=new L,Fr=new an;class _l extends Pt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const i=Math.pow(10,4),s=Math.cos(ls*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let g=0;g<c;g+=3){a?(l[0]=a.getX(g),l[1]=a.getX(g+1),l[2]=a.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);const{a:_,b:m,c:p}=Fr;if(_.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),p.fromBufferAttribute(o,l[2]),Fr.getNormal(za),u[0]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){const M=(v+1)%3,x=u[v],b=u[M],T=Fr[h[v]],R=Fr[h[M]],C=`${x}_${b}`,E=`${b}_${x}`;E in d&&d[E]?(za.dot(d[E].normal)<=s&&(f.push(T.x,T.y,T.z),f.push(R.x,R.y,R.z)),d[E]=null):C in d||(d[C]={index0:l[v],index1:l[M],normal:za.clone()})}}for(const g in d)if(d[g]){const{index0:_,index1:m}=d[g];Nr.fromBufferAttribute(o,_),Or.fromBufferAttribute(o,m),f.push(Nr.x,Nr.y,Nr.z),f.push(Or.x,Or.y,Or.z)}this.setAttribute("position",new at(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class na extends nr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new na(e.radius,e.detail)}}class oa extends nr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new oa(e.radius,e.detail)}}class Yn extends Pt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=e/o,d=t/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const v=p*d-a;for(let M=0;M<l;M++){const x=M*u-s;g.push(x,-v,0),_.push(0,0,1),m.push(M/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){const M=v+l*p,x=v+l*(p+1),b=v+1+l*(p+1),T=v+1+l*p;f.push(M,x,T),f.push(x,b,T)}this.setIndex(f),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(_,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ni extends Pt{constructor(e=.5,t=1,n=32,i=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],c=[],l=[],h=[];let u=e;const d=(t-e)/i,f=new L,g=new le;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){const p=s+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<i;_++){const m=_*(n+1);for(let p=0;p<n;p++){const v=p+m,M=v,x=v+n+1,b=v+n+2,T=v+1;o.push(M,x,T),o.push(x,b,T)}}this.setIndex(o),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ni(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ci extends Pt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new L,d=new L,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const v=[],M=p/n;let x=0;p===0&&a===0?x=.5/t:p===n&&c===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){const T=b/t;u.x=-e*Math.cos(i+T*s)*Math.sin(a+M*o),u.y=e*Math.cos(a+M*o),u.z=e*Math.sin(i+T*s)*Math.sin(a+M*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(T+x,1-M),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){const M=h[p][v+1],x=h[p][v],b=h[p+1][v],T=h[p+1][v+1];(p!==0||a>0)&&f.push(M,x,T),(p!==n-1||c<Math.PI)&&f.push(x,b,T)}this.setIndex(f),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(_,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class li extends Pt{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],c=[],l=[],h=new L,u=new L,d=new L;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const _=g/i*s,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const _=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,v=(i+1)*f+g;a.push(_,m,v),a.push(m,p,v)}this.setIndex(a),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new li(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class df extends Pt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],n=new Set,i=new L,s=new L;if(e.index!==null){const a=e.attributes.position,o=e.index;let c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){const u=c[l],d=u.start,f=u.count;for(let g=d,_=d+f;g<_;g+=3)for(let m=0;m<3;m++){const p=o.getX(g+m),v=o.getX(g+(m+1)%3);i.fromBufferAttribute(a,p),s.fromBufferAttribute(a,v),xl(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{const a=e.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){const h=3*o+l,u=3*o+(l+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),xl(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new at(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function xl(r,e,t){const n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}class Mt extends An{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gh,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Nn extends Mt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class ff extends An{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class pf extends An{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ur(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function mf(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function gf(r){function e(i,s){return r[i]-r[s]}const t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function vl(r,e,t){const n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){const o=t[s]*e;for(let c=0;c!==e;++c)i[a++]=r[o+c]}return i}function kh(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push.apply(t,a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}class ir{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=s)){const o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class _f extends ir{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lc,endingEnd:Lc}}intervalChanged_(e,t,n){const i=this.parameterPositions;let s=e-2,a=e+1,o=i[s],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ic:s=e,o=2*t-n;break;case Pc:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ic:a=e,c=2*n-t;break;case Pc:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,v=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,M=(-1-f)*m+(1.5+f)*_+.5*g,x=f*m-f*_;for(let b=0;b!==o;++b)s[b]=p*a[h+b]+v*a[l+b]+M*a[c+b]+x*a[u+b];return s}}class xf extends ir{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[l+d]*u+a[c+d]*h;return s}}class vf extends ir{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class On{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ur(t,this.TimeBufferType),this.values=Ur(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ur(e.times,Array),values:Ur(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _f(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Zs:t=this.InterpolantFactoryMethodDiscrete;break;case js:t=this.InterpolantFactoryMethodLinear;break;case da:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zs;case this.InterpolantFactoryMethodLinear:return js;case this.InterpolantFactoryMethodSmooth:return da}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);const o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&mf(i))for(let o=0,c=i.length;o!==c;++o){const l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===da,s=e.length-1;let a=1;for(let o=1;o<s;++o){let c=!1;const l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{const u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){const _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];const u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=js;class ys extends On{constructor(e,t,n){super(e,t,n)}}ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Zs;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;class zh extends On{}zh.prototype.ValueTypeName="color";class vs extends On{}vs.prototype.ValueTypeName="number";class Sf extends ir{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t);let l=e*o;for(let h=l+o;l!==h;l+=4)pi.slerpFlat(s,0,a,l-o,a,l,c);return s}}class Ss extends On{InterpolantFactoryMethodLinear(e){return new Sf(this.times,this.values,this.getValueSize(),e)}}Ss.prototype.ValueTypeName="quaternion";Ss.prototype.InterpolantFactoryMethodSmooth=void 0;class As extends On{constructor(e,t,n){super(e,t,n)}}As.prototype.ValueTypeName="string";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=Zs;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;class Ms extends On{}Ms.prototype.ValueTypeName="vector";class Mf{constructor(e="",t=-1,n=[],i=Gu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=yn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(yf(n[a]).scale(i));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,a=n.length;s!==a;++s)t.push(On.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const s=t.length,a=[];for(let o=0;o<s;o++){let c=[],l=[];c.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);const h=gf(c);c=vl(c,1,h),l=vl(l,1,h),!i&&c[0]===0&&(c.push(s),l.push(l[0])),a.push(new vs(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],h=l.name.match(s);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(l)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,g,_){if(f.length!==0){const m=[],p=[];kh(f,m,p,g),m.length!==0&&_.push(new u(d,m,p))}},i=[],s=e.name||"default",a=e.fps||30,o=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let u=0;u<l.length;u++){const d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(const _ in f){const m=[],p=[];for(let v=0;v!==d[g].morphTargets.length;++v){const M=d[g];m.push(M.time),p.push(M.morphTarget===_?1:0)}i.push(new vs(".morphTargetInfluence["+_+"]",m,p))}c=f.length*a}else{const f=".bones["+t[u].name+"]";n(Ms,f+".position",d,"pos",i),n(Ss,f+".quaternion",d,"rot",i),n(Ms,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,c,i,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Ef(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return vs;case"vector":case"vector2":case"vector3":case"vector4":return Ms;case"color":return zh;case"quaternion":return Ss;case"bool":case"boolean":return ys;case"string":return As}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function yf(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Ef(r.type);if(r.times===void 0){const t=[],n=[];kh(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}const hi={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class Af{constructor(e,t,n){const i=this;let s=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){const f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const Tf=new Af;class Ts{constructor(e){this.manager=e!==void 0?e:Tf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Ts.DEFAULT_MATERIAL_NAME="__DEFAULT";const Hn={};class Rf extends Error{constructor(e,t){super(e),this.response=t}}class Gh extends Ts{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=hi.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Hn[e]!==void 0){Hn[e].push({onLoad:t,onProgress:n,onError:i});return}Hn[e]=[],Hn[e].push({onLoad:t,onProgress:n,onError:i});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=Hn[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let _=0;const m=new ReadableStream({start(p){v();function v(){u.read().then(({done:M,value:x})=>{if(M)p.close();else{_+=x.byteLength;const b=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let T=0,R=h.length;T<R;T++){const C=h[T];C.onProgress&&C.onProgress(b)}p.enqueue(x),v()}},M=>{p.error(M)})}}});return new Response(m)}else throw new Rf(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{hi.add(e,l);const h=Hn[e];delete Hn[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{const h=Hn[e];if(h===void 0)throw this.manager.itemError(e),l;delete Hn[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class wf extends Ts{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=hi.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;const o=Js("img");function c(){h(),hi.add(e,this),t&&t(this),s.manager.itemEnd(e)}function l(u){h(),i&&i(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}}class Hh extends Ts{constructor(e){super(e)}load(e,t,n,i){const s=new Ft,a=new wf(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}}class sr extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Vh extends sr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ga=new He,Sl=new L,Ml=new L;class fc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new oc,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Sl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sl),Ml.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ml),t.updateMatrixWorld(),Ga.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ga),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ga)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class bf extends fc{constructor(){super(new qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=_s*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Cf extends sr{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new bf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const El=new He,ks=new L,Ha=new L;class Lf extends fc{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ks.setFromMatrixPosition(e.matrixWorld),n.position.copy(ks),Ha.copy(n.position),Ha.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ha),n.updateMatrixWorld(),i.makeTranslation(-ks.x,-ks.y,-ks.z),El.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(El)}}class Wh extends sr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Lf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class pc extends Rh{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class If extends fc{constructor(){super(new pc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ii extends sr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new If}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Xh extends sr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Ks{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Pf extends Ts{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=hi.get(e);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),s.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return hi.add(e,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){i&&i(l),hi.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});hi.add(e,c),s.manager.itemStart(e)}}class Df extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}const mc="\\[\\]\\.:\\/",Nf=new RegExp("["+mc+"]","g"),gc="[^"+mc+"]",Of="[^"+mc.replace("\\.","")+"]",Ff=/((?:WC+[\/:])*)/.source.replace("WC",gc),Uf=/(WCOD+)?/.source.replace("WCOD",Of),Bf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gc),kf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gc),zf=new RegExp("^"+Ff+Uf+Bf+kf+"$"),Gf=["material","materials","bones","map"];class Hf{constructor(e,t,n){const i=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class _t{constructor(e,t,n){this.path=t,this.parsedPath=n||_t.parseTrackName(t),this.node=_t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new _t.Composite(e,t,n):new _t(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Nf,"")}static parseTrackName(e){const t=zf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);Gf.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let a=0;a<s.length;a++){const o=s[a];if(o.name===t||o.uuid===t)return o;const c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let s=t.propertyIndex;if(e||(e=_t.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const a=e[i];if(a===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}_t.Composite=Hf;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Vf extends Ws{constructor(e=10,t=10,n=4473924,i=8947848){n=new Le(n),i=new Le(i);const s=t/2,a=e/t,o=e/2,c=[],l=[];for(let d=0,f=0,g=-o;d<=t;d++,g+=a){c.push(-o,0,g,o,0,g),c.push(g,0,-o,g,0,o);const _=d===s?n:i;_.toArray(l,f),f+=3,_.toArray(l,f),f+=3,_.toArray(l,f),f+=3,_.toArray(l,f),f+=3}const h=new Pt;h.setAttribute("position",new at(c,3)),h.setAttribute("color",new at(l,3));const u=new Li({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function yl(r,e,t,n){const i=Wf(n);switch(t){case lh:return r*e;case uh:return r*e;case dh:return r*e*2;case ec:return r*e/i.components*i.byteLength;case tc:return r*e/i.components*i.byteLength;case fh:return r*e*2/i.components*i.byteLength;case nc:return r*e*2/i.components*i.byteLength;case hh:return r*e*3/i.components*i.byteLength;case pn:return r*e*4/i.components*i.byteLength;case ic:return r*e*4/i.components*i.byteLength;case Vr:case Wr:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Xr:case Yr:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case _o:case vo:return Math.max(r,16)*Math.max(e,8)/4;case go:case xo:return Math.max(r,8)*Math.max(e,8)/2;case So:case Mo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Eo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case yo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ao:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case To:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case wo:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case bo:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Co:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Lo:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Io:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Po:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Do:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case No:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Oo:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Fo:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Kr:case Uo:case Bo:return Math.ceil(r/4)*Math.ceil(e/4)*16;case ph:case ko:return Math.ceil(r/4)*Math.ceil(e/4)*8;case zo:case Go:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wf(r){switch(r){case $n:case ah:return{byteLength:1,components:1};case qs:case oh:case tr:return{byteLength:2,components:1};case $o:case Qo:return{byteLength:2,components:4};case Pi:case Jo:case En:return{byteLength:4,components:1};case ch:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jo);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Yh(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Xf(r){const e=new WeakMap;function t(o,c){const l=o.array,h=o.usage,u=l.byteLength,d=r.createBuffer();r.bindBuffer(c,d),r.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=r.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=r.SHORT;else if(l instanceof Uint32Array)f=r.UNSIGNED_INT;else if(l instanceof Int32Array)f=r.INT;else if(l instanceof Int8Array)f=r.BYTE;else if(l instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(r.bindBuffer(l,o),u.length===0)r.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];r.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(r.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:s,update:a}}var Yf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,qf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$f=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Qf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ep=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,np=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ip=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,rp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ap=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,mp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,gp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,_p=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,xp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ep="gl_FragColor = linearToOutputTexel( gl_FragColor );",yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ap=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Tp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,wp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Cp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ip=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Np=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Op=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Up=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Bp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,kp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Wp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Xp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Yp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Kp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$p=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,em=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,tm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,im=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,am=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,cm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,hm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,mm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_m=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Mm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Em=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Am=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,bm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Cm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Lm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Im=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Dm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Om=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,km=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,zm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Wm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Xm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ym=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,$m=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Qm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,eg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ng=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ag=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,og=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,hg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ug=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,dg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,fg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,gg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_g=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Sg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Mg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Eg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,yg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ag=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ze={alphahash_fragment:Yf,alphahash_pars_fragment:Kf,alphamap_fragment:qf,alphamap_pars_fragment:Zf,alphatest_fragment:jf,alphatest_pars_fragment:Jf,aomap_fragment:$f,aomap_pars_fragment:Qf,batching_pars_vertex:ep,batching_vertex:tp,begin_vertex:np,beginnormal_vertex:ip,bsdfs:sp,iridescence_fragment:rp,bumpmap_pars_fragment:ap,clipping_planes_fragment:op,clipping_planes_pars_fragment:cp,clipping_planes_pars_vertex:lp,clipping_planes_vertex:hp,color_fragment:up,color_pars_fragment:dp,color_pars_vertex:fp,color_vertex:pp,common:mp,cube_uv_reflection_fragment:gp,defaultnormal_vertex:_p,displacementmap_pars_vertex:xp,displacementmap_vertex:vp,emissivemap_fragment:Sp,emissivemap_pars_fragment:Mp,colorspace_fragment:Ep,colorspace_pars_fragment:yp,envmap_fragment:Ap,envmap_common_pars_fragment:Tp,envmap_pars_fragment:Rp,envmap_pars_vertex:wp,envmap_physical_pars_fragment:Bp,envmap_vertex:bp,fog_vertex:Cp,fog_pars_vertex:Lp,fog_fragment:Ip,fog_pars_fragment:Pp,gradientmap_pars_fragment:Dp,lightmap_pars_fragment:Np,lights_lambert_fragment:Op,lights_lambert_pars_fragment:Fp,lights_pars_begin:Up,lights_toon_fragment:kp,lights_toon_pars_fragment:zp,lights_phong_fragment:Gp,lights_phong_pars_fragment:Hp,lights_physical_fragment:Vp,lights_physical_pars_fragment:Wp,lights_fragment_begin:Xp,lights_fragment_maps:Yp,lights_fragment_end:Kp,logdepthbuf_fragment:qp,logdepthbuf_pars_fragment:Zp,logdepthbuf_pars_vertex:jp,logdepthbuf_vertex:Jp,map_fragment:$p,map_pars_fragment:Qp,map_particle_fragment:em,map_particle_pars_fragment:tm,metalnessmap_fragment:nm,metalnessmap_pars_fragment:im,morphinstance_vertex:sm,morphcolor_vertex:rm,morphnormal_vertex:am,morphtarget_pars_vertex:om,morphtarget_vertex:cm,normal_fragment_begin:lm,normal_fragment_maps:hm,normal_pars_fragment:um,normal_pars_vertex:dm,normal_vertex:fm,normalmap_pars_fragment:pm,clearcoat_normal_fragment_begin:mm,clearcoat_normal_fragment_maps:gm,clearcoat_pars_fragment:_m,iridescence_pars_fragment:xm,opaque_fragment:vm,packing:Sm,premultiplied_alpha_fragment:Mm,project_vertex:Em,dithering_fragment:ym,dithering_pars_fragment:Am,roughnessmap_fragment:Tm,roughnessmap_pars_fragment:Rm,shadowmap_pars_fragment:wm,shadowmap_pars_vertex:bm,shadowmap_vertex:Cm,shadowmask_pars_fragment:Lm,skinbase_vertex:Im,skinning_pars_vertex:Pm,skinning_vertex:Dm,skinnormal_vertex:Nm,specularmap_fragment:Om,specularmap_pars_fragment:Fm,tonemapping_fragment:Um,tonemapping_pars_fragment:Bm,transmission_fragment:km,transmission_pars_fragment:zm,uv_pars_fragment:Gm,uv_pars_vertex:Hm,uv_vertex:Vm,worldpos_vertex:Wm,background_vert:Xm,background_frag:Ym,backgroundCube_vert:Km,backgroundCube_frag:qm,cube_vert:Zm,cube_frag:jm,depth_vert:Jm,depth_frag:$m,distanceRGBA_vert:Qm,distanceRGBA_frag:eg,equirect_vert:tg,equirect_frag:ng,linedashed_vert:ig,linedashed_frag:sg,meshbasic_vert:rg,meshbasic_frag:ag,meshlambert_vert:og,meshlambert_frag:cg,meshmatcap_vert:lg,meshmatcap_frag:hg,meshnormal_vert:ug,meshnormal_frag:dg,meshphong_vert:fg,meshphong_frag:pg,meshphysical_vert:mg,meshphysical_frag:gg,meshtoon_vert:_g,meshtoon_frag:xg,points_vert:vg,points_frag:Sg,shadow_vert:Mg,shadow_frag:Eg,sprite_vert:yg,sprite_frag:Ag},ue={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},bn={basic:{uniforms:$t([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:$t([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Le(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:$t([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:$t([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:$t([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Le(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:$t([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:$t([ue.points,ue.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:$t([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:$t([ue.common,ue.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:$t([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:$t([ue.sprite,ue.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:$t([ue.common,ue.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:$t([ue.lights,ue.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};bn.physical={uniforms:$t([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const Br={r:0,b:0,g:0},Ei=new In,Tg=new He;function Rg(r,e,t,n,i,s,a){const o=new Le(0);let c=s===!0?0:1,l,h,u=null,d=0,f=null;function g(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?t:e).get(x)),x}function _(M){let x=!1;const b=g(M);b===null?p(o,c):b&&b.isColor&&(p(b,1),x=!0);const T=r.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(M,x){const b=g(x);b&&(b.isCubeTexture||b.mapping===ia)?(h===void 0&&(h=new re(new vt(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:xs(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ei.copy(x.backgroundRotation),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Tg.makeRotationFromEuler(Ei)),h.material.toneMapped=rt.getTransfer(b.colorSpace)!==xt,(u!==b||d!==b.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,f=r.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new re(new Yn(2,2),new fi({name:"BackgroundMaterial",uniforms:xs(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=rt.getTransfer(b.colorSpace)!==xt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,u=b,d=b.version,f=r.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,x){M.getRGB(Br,Th(r)),n.buffers.color.setClear(Br.r,Br.g,Br.b,x,a)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(M,x=1){o.set(M),c=x,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(o,c)},render:_,addToRenderList:m,dispose:v}}function wg(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,a=!1;function o(S,I,B,U,V){let j=!1;const W=u(U,B,I);s!==W&&(s=W,l(s.object)),j=f(S,U,B,V),j&&g(S,U,B,V),V!==null&&e.update(V,r.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,x(S,I,B,U),V!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return r.createVertexArray()}function l(S){return r.bindVertexArray(S)}function h(S){return r.deleteVertexArray(S)}function u(S,I,B){const U=B.wireframe===!0;let V=n[S.id];V===void 0&&(V={},n[S.id]=V);let j=V[I.id];j===void 0&&(j={},V[I.id]=j);let W=j[U];return W===void 0&&(W=d(c()),j[U]=W),W}function d(S){const I=[],B=[],U=[];for(let V=0;V<t;V++)I[V]=0,B[V]=0,U[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:B,attributeDivisors:U,object:S,attributes:{},index:null}}function f(S,I,B,U){const V=s.attributes,j=I.attributes;let W=0;const J=B.getAttributes();for(const k in J)if(J[k].location>=0){const te=V[k];let ae=j[k];if(ae===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(ae=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(ae=S.instanceColor)),te===void 0||te.attribute!==ae||ae&&te.data!==ae.data)return!0;W++}return s.attributesNum!==W||s.index!==U}function g(S,I,B,U){const V={},j=I.attributes;let W=0;const J=B.getAttributes();for(const k in J)if(J[k].location>=0){let te=j[k];te===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(te=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(te=S.instanceColor));const ae={};ae.attribute=te,te&&te.data&&(ae.data=te.data),V[k]=ae,W++}s.attributes=V,s.attributesNum=W,s.index=U}function _(){const S=s.newAttributes;for(let I=0,B=S.length;I<B;I++)S[I]=0}function m(S){p(S,0)}function p(S,I){const B=s.newAttributes,U=s.enabledAttributes,V=s.attributeDivisors;B[S]=1,U[S]===0&&(r.enableVertexAttribArray(S),U[S]=1),V[S]!==I&&(r.vertexAttribDivisor(S,I),V[S]=I)}function v(){const S=s.newAttributes,I=s.enabledAttributes;for(let B=0,U=I.length;B<U;B++)I[B]!==S[B]&&(r.disableVertexAttribArray(B),I[B]=0)}function M(S,I,B,U,V,j,W){W===!0?r.vertexAttribIPointer(S,I,B,V,j):r.vertexAttribPointer(S,I,B,U,V,j)}function x(S,I,B,U){_();const V=U.attributes,j=B.getAttributes(),W=I.defaultAttributeValues;for(const J in j){const k=j[J];if(k.location>=0){let H=V[J];if(H===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(H=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(H=S.instanceColor)),H!==void 0){const te=H.normalized,ae=H.itemSize,he=e.get(H);if(he===void 0)continue;const Ve=he.buffer,K=he.type,ie=he.bytesPerElement,Ae=K===r.INT||K===r.UNSIGNED_INT||H.gpuType===Jo;if(H.isInterleavedBufferAttribute){const de=H.data,we=de.stride,Fe=H.offset;if(de.isInstancedInterleavedBuffer){for(let Ke=0;Ke<k.locationSize;Ke++)p(k.location+Ke,de.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Ke=0;Ke<k.locationSize;Ke++)m(k.location+Ke);r.bindBuffer(r.ARRAY_BUFFER,Ve);for(let Ke=0;Ke<k.locationSize;Ke++)M(k.location+Ke,ae/k.locationSize,K,te,we*ie,(Fe+ae/k.locationSize*Ke)*ie,Ae)}else{if(H.isInstancedBufferAttribute){for(let de=0;de<k.locationSize;de++)p(k.location+de,H.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let de=0;de<k.locationSize;de++)m(k.location+de);r.bindBuffer(r.ARRAY_BUFFER,Ve);for(let de=0;de<k.locationSize;de++)M(k.location+de,ae/k.locationSize,K,te,ae*ie,ae/k.locationSize*de*ie,Ae)}}else if(W!==void 0){const te=W[J];if(te!==void 0)switch(te.length){case 2:r.vertexAttrib2fv(k.location,te);break;case 3:r.vertexAttrib3fv(k.location,te);break;case 4:r.vertexAttrib4fv(k.location,te);break;default:r.vertexAttrib1fv(k.location,te)}}}}v()}function b(){C();for(const S in n){const I=n[S];for(const B in I){const U=I[B];for(const V in U)h(U[V].object),delete U[V];delete I[B]}delete n[S]}}function T(S){if(n[S.id]===void 0)return;const I=n[S.id];for(const B in I){const U=I[B];for(const V in U)h(U[V].object),delete U[V];delete I[B]}delete n[S.id]}function R(S){for(const I in n){const B=n[I];if(B[S.id]===void 0)continue;const U=B[S.id];for(const V in U)h(U[V].object),delete U[V];delete B[S.id]}}function C(){E(),a=!0,s!==i&&(s=i,l(s.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function bg(r,e,t){let n;function i(l){n=l}function s(l,h){r.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(r.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Cg(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(R){return!(R!==pn&&n.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const C=R===tr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==$n&&n.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==En&&!C)}function c(R){if(R==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),M=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,T=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:b,maxSamples:T}}function Lg(r){const e=this;let t=null,n=0,i=!1,s=!1;const a=new Ti,o=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):l();else{const v=s?0:n,M=v*4;let x=p.clippingState||null;c.value=x,x=h(g,d,M,f);for(let b=0;b!==M;++b)x[b]=t[b];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=f+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,x=f;M!==_;++M,x+=4)a.copy(u[M]).applyMatrix4(v,o),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Ig(r){let e=new WeakMap;function t(a,o){return o===po?a.mapping=fs:o===mo&&(a.mapping=ps),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===po||o===mo)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Hd(c.height);return l.fromEquirectangularTexture(r,a),e.set(a,l),a.addEventListener("dispose",i),t(l.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const rs=4,Al=[.125,.215,.35,.446,.526,.582],bi=20,Va=new pc,Tl=new Le;let Wa=null,Xa=0,Ya=0,Ka=!1;const Ri=(1+Math.sqrt(5))/2,es=1/Ri,Rl=[new L(-Ri,es,0),new L(Ri,es,0),new L(-es,0,Ri),new L(es,0,Ri),new L(0,Ri,-es),new L(0,Ri,es),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class Yo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Wa=this._renderer.getRenderTarget(),Xa=this._renderer.getActiveCubeFace(),Ya=this._renderer.getActiveMipmapLevel(),Ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Wa,Xa,Ya),this._renderer.xr.enabled=Ka,e.scissorTest=!1,kr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fs||e.mapping===ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wa=this._renderer.getRenderTarget(),Xa=this._renderer.getActiveCubeFace(),Ya=this._renderer.getActiveMipmapLevel(),Ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:on,minFilter:on,generateMipmaps:!1,type:tr,format:pn,colorSpace:en,depthBuffer:!1},i=wl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wl(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Pg(s)),this._blurMaterial=Dg(s,e,t)}return i}_compileMaterial(e){const t=new re(this._lodPlanes[0],e);this._renderer.compile(t,Va)}_sceneToCubeUV(e,t,n,i){const o=new qt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Tl),h.toneMapping=di,h.autoClear=!1;const f=new Pe({name:"PMREM.Background",side:Wt,depthWrite:!1,depthTest:!1}),g=new re(new vt,f);let _=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,_=!0):(f.color.copy(Tl),_=!0);for(let p=0;p<6;p++){const v=p%3;v===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):v===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const M=this._cubeSize;kr(i,v*M,p>2?M:0,M,M),h.setRenderTarget(i),_&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===fs||e.mapping===ps;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bl());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new re(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const c=this._cubeSize;kr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Va)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Rl[(i-s-1)%Rl.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new re(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*bi-1),_=s/g,m=isFinite(s)?1+Math.floor(h*_):bi;m>bi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bi}`);const p=[];let v=0;for(let R=0;R<bi;++R){const C=R/_,E=Math.exp(-C*C/2);p.push(E),R===0?v+=E:R<m&&(v+=2*E)}for(let R=0;R<p.length;R++)p[R]=p[R]/v;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;const x=this._sizeLods[i],b=3*x*(i>M-rs?i-M+rs:0),T=4*(this._cubeSize-x);kr(t,b,T,3*x,2*x),c.setRenderTarget(t),c.render(u,Va)}}function Pg(r){const e=[],t=[],n=[];let i=r;const s=r-rs+1+Al.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);t.push(o);let c=1/o;a>r-rs?c=Al[a-r+rs-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,v=new Float32Array(_*g*f),M=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let T=0;T<f;T++){const R=T%3*2/3-1,C=T>2?0:-1,E=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];v.set(E,_*g*T),M.set(d,m*g*T);const S=[T,T,T,T,T,T];x.set(S,p*g*T)}const b=new Pt;b.setAttribute("position",new Zt(v,_)),b.setAttribute("uv",new Zt(M,m)),b.setAttribute("faceIndex",new Zt(x,p)),e.push(b),i>rs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function wl(r,e,t){const n=new Di(r,e,t);return n.texture.mapping=ia,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function kr(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Dg(r,e,t){const n=new Float32Array(bi),i=new L(0,1,0);return new fi({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:_c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function bl(){return new fi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Cl(){return new fi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function _c(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Ng(r){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===po||c===mo,h=c===fs||c===ps;if(l||h){let u=e.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Yo(r)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Yo(r)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function i(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function s(o){const c=o.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Og(r){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&ns("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Fg(r,e,t,n){const i={},s=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete i[d.id];const f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)e.update(d[f],r.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const v=f.array;_=f.version;for(let M=0,x=v.length;M<x;M+=3){const b=v[M+0],T=v[M+1],R=v[M+2];d.push(b,T,T,R,R,b)}}else if(g!==void 0){const v=g.array;_=g.version;for(let M=0,x=v.length/3-1;M<x;M+=3){const b=M+0,T=M+1,R=M+2;d.push(b,T,T,R,R,b)}}else return;const m=new(xh(d)?Ah:yh)(d,1);m.version=_;const p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Ug(r,e,t){let n;function i(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function c(d,f){r.drawElements(n,f,s,d*a),t.update(f,n,1)}function l(d,f,g){g!==0&&(r.drawElementsInstanced(n,f,s,d*a,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,_,0,g);let p=0;for(let v=0;v<g;v++)p+=f[v]*_[v];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Bg(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function kg(r,e,t){const n=new WeakMap,i=new dt;function s(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let S=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",S)};var f=S;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),m===!0&&(x=3);let b=o.attributes.position.count*x,T=1;b>e.maxTextureSize&&(T=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const R=new Float32Array(b*T*4*u),C=new Sh(R,b,T,u);C.type=En,C.needsUpdate=!0;const E=x*4;for(let I=0;I<u;I++){const B=p[I],U=v[I],V=M[I],j=b*T*4*I;for(let W=0;W<B.count;W++){const J=W*E;g===!0&&(i.fromBufferAttribute(B,W),R[j+J+0]=i.x,R[j+J+1]=i.y,R[j+J+2]=i.z,R[j+J+3]=0),_===!0&&(i.fromBufferAttribute(U,W),R[j+J+4]=i.x,R[j+J+5]=i.y,R[j+J+6]=i.z,R[j+J+7]=0),m===!0&&(i.fromBufferAttribute(V,W),R[j+J+8]=i.x,R[j+J+9]=i.y,R[j+J+10]=i.z,R[j+J+11]=V.itemSize===4?i.w:1)}}d={count:u,texture:C,size:new le(b,T)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(r,"morphTargetBaseInfluence",_),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function zg(r,e,t,n){let i=new WeakMap;function s(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function a(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}const Kh=new Ft,Ll=new Nh(1,1),qh=new Sh,Zh=new Rd,jh=new wh,Il=[],Pl=[],Dl=new Float32Array(16),Nl=new Float32Array(9),Ol=new Float32Array(4);function Rs(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=Il[i];if(s===void 0&&(s=new Float32Array(i),Il[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Ut(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Bt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function ca(r,e){let t=Pl[e];t===void 0&&(t=new Int32Array(e),Pl[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Gg(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Hg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;r.uniform2fv(this.addr,e),Bt(t,e)}}function Vg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;r.uniform3fv(this.addr,e),Bt(t,e)}}function Wg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;r.uniform4fv(this.addr,e),Bt(t,e)}}function Xg(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ut(t,n))return;Ol.set(n),r.uniformMatrix2fv(this.addr,!1,Ol),Bt(t,n)}}function Yg(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ut(t,n))return;Nl.set(n),r.uniformMatrix3fv(this.addr,!1,Nl),Bt(t,n)}}function Kg(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ut(t,n))return;Dl.set(n),r.uniformMatrix4fv(this.addr,!1,Dl),Bt(t,n)}}function qg(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Zg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;r.uniform2iv(this.addr,e),Bt(t,e)}}function jg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;r.uniform3iv(this.addr,e),Bt(t,e)}}function Jg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;r.uniform4iv(this.addr,e),Bt(t,e)}}function $g(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Qg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;r.uniform2uiv(this.addr,e),Bt(t,e)}}function e_(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;r.uniform3uiv(this.addr,e),Bt(t,e)}}function t_(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;r.uniform4uiv(this.addr,e),Bt(t,e)}}function n_(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Ll.compareFunction=_h,s=Ll):s=Kh,t.setTexture2D(e||s,i)}function i_(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Zh,i)}function s_(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||jh,i)}function r_(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||qh,i)}function a_(r){switch(r){case 5126:return Gg;case 35664:return Hg;case 35665:return Vg;case 35666:return Wg;case 35674:return Xg;case 35675:return Yg;case 35676:return Kg;case 5124:case 35670:return qg;case 35667:case 35671:return Zg;case 35668:case 35672:return jg;case 35669:case 35673:return Jg;case 5125:return $g;case 36294:return Qg;case 36295:return e_;case 36296:return t_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return i_;case 35680:case 36300:case 36308:case 36293:return s_;case 36289:case 36303:case 36311:case 36292:return r_}}function o_(r,e){r.uniform1fv(this.addr,e)}function c_(r,e){const t=Rs(e,this.size,2);r.uniform2fv(this.addr,t)}function l_(r,e){const t=Rs(e,this.size,3);r.uniform3fv(this.addr,t)}function h_(r,e){const t=Rs(e,this.size,4);r.uniform4fv(this.addr,t)}function u_(r,e){const t=Rs(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function d_(r,e){const t=Rs(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function f_(r,e){const t=Rs(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function p_(r,e){r.uniform1iv(this.addr,e)}function m_(r,e){r.uniform2iv(this.addr,e)}function g_(r,e){r.uniform3iv(this.addr,e)}function __(r,e){r.uniform4iv(this.addr,e)}function x_(r,e){r.uniform1uiv(this.addr,e)}function v_(r,e){r.uniform2uiv(this.addr,e)}function S_(r,e){r.uniform3uiv(this.addr,e)}function M_(r,e){r.uniform4uiv(this.addr,e)}function E_(r,e,t){const n=this.cache,i=e.length,s=ca(t,i);Ut(n,s)||(r.uniform1iv(this.addr,s),Bt(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Kh,s[a])}function y_(r,e,t){const n=this.cache,i=e.length,s=ca(t,i);Ut(n,s)||(r.uniform1iv(this.addr,s),Bt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Zh,s[a])}function A_(r,e,t){const n=this.cache,i=e.length,s=ca(t,i);Ut(n,s)||(r.uniform1iv(this.addr,s),Bt(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||jh,s[a])}function T_(r,e,t){const n=this.cache,i=e.length,s=ca(t,i);Ut(n,s)||(r.uniform1iv(this.addr,s),Bt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||qh,s[a])}function R_(r){switch(r){case 5126:return o_;case 35664:return c_;case 35665:return l_;case 35666:return h_;case 35674:return u_;case 35675:return d_;case 35676:return f_;case 5124:case 35670:return p_;case 35667:case 35671:return m_;case 35668:case 35672:return g_;case 35669:case 35673:return __;case 5125:return x_;case 36294:return v_;case 36295:return S_;case 36296:return M_;case 35678:case 36198:case 36298:case 36306:case 35682:return E_;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return A_;case 36289:case 36303:case 36311:case 36292:return T_}}class w_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=a_(t.type)}}class b_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=R_(t.type)}}class C_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(e,t[o.id],n)}}}const qa=/(\w+)(\])?(\[|\.)?/g;function Fl(r,e){r.seq.push(e),r.map[e.id]=e}function L_(r,e,t){const n=r.name,i=n.length;for(qa.lastIndex=0;;){const s=qa.exec(n),a=qa.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Fl(t,l===void 0?new w_(o,r,e):new b_(o,r,e));break}else{let u=t.map[o];u===void 0&&(u=new C_(o),Fl(t,u)),t=u}}}class qr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),a=e.getUniformLocation(t,s.name);L_(s,a,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){const o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function Ul(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const I_=37297;let P_=0;function D_(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Bl=new Ye;function N_(r){rt._getMatrix(Bl,rt.workingColorSpace,r);const e=`mat3( ${Bl.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(r)){case Jr:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function kl(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+D_(r.getShaderSource(e),a)}else return i}function O_(r,e){const t=N_(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function F_(r,e){let t;switch(e){case Nu:t="Linear";break;case Ou:t="Reinhard";break;case Fu:t="Cineon";break;case ih:t="ACESFilmic";break;case Bu:t="AgX";break;case ku:t="Neutral";break;case Uu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const zr=new L;function U_(){rt.getLuminanceCoefficients(zr);const r=zr.x.toFixed(4),e=zr.y.toFixed(4),t=zr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B_(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hs).join(`
`)}function k_(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function z_(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function Hs(r){return r!==""}function zl(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Gl(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const G_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ko(r){return r.replace(G_,V_)}const H_=new Map;function V_(r,e){let t=Ze[e];if(t===void 0){const n=H_.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ko(t)}const W_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hl(r){return r.replace(W_,X_)}function X_(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Vl(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Y_(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===th?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===fu?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Vn&&(e="SHADOWMAP_TYPE_VSM"),e}function K_(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case fs:case ps:e="ENVMAP_TYPE_CUBE";break;case ia:e="ENVMAP_TYPE_CUBE_UV";break}return e}function q_(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case ps:e="ENVMAP_MODE_REFRACTION";break}return e}function Z_(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case nh:e="ENVMAP_BLENDING_MULTIPLY";break;case Pu:e="ENVMAP_BLENDING_MIX";break;case Du:e="ENVMAP_BLENDING_ADD";break}return e}function j_(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function J_(r,e,t,n){const i=r.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=Y_(t),l=K_(t),h=q_(t),u=Z_(t),d=j_(t),f=B_(t),g=k_(s),_=i.createProgram();let m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Hs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Hs).join(`
`),p.length>0&&(p+=`
`)):(m=[Vl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hs).join(`
`),p=[Vl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?Ze.tonemapping_pars_fragment:"",t.toneMapping!==di?F_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,O_("linearToOutputTexel",t.outputColorSpace),U_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hs).join(`
`)),a=Ko(a),a=zl(a,t),a=Gl(a,t),o=Ko(o),o=zl(o,t),o=Gl(o,t),a=Hl(a),o=Hl(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=v+m+a,x=v+p+o,b=Ul(i,i.VERTEX_SHADER,M),T=Ul(i,i.FRAGMENT_SHADER,x);i.attachShader(_,b),i.attachShader(_,T),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function R(I){if(r.debug.checkShaderErrors){const B=i.getProgramInfoLog(_).trim(),U=i.getShaderInfoLog(b).trim(),V=i.getShaderInfoLog(T).trim();let j=!0,W=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(j=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,b,T);else{const J=kl(i,b,"vertex"),k=kl(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+B+`
`+J+`
`+k)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(U===""||V==="")&&(W=!1);W&&(I.diagnostics={runnable:j,programLog:B,vertexShader:{log:U,prefix:m},fragmentShader:{log:V,prefix:p}})}i.deleteShader(b),i.deleteShader(T),C=new qr(i,_),E=z_(i,_)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(_,I_)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=P_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=T,this}let $_=0;class Q_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new e0(e),t.set(e,n)),n}}class e0{constructor(e){this.id=$_++,this.code=e,this.usedTimes=0}}function t0(r,e,t,n,i,s,a){const o=new Mh,c=new Q_,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return l.add(E),E===0?"uv":`uv${E}`}function m(E,S,I,B,U){const V=B.fog,j=U.geometry,W=E.isMeshStandardMaterial?B.environment:null,J=(E.isMeshStandardMaterial?t:e).get(E.envMap||W),k=J&&J.mapping===ia?J.image.height:null,H=g[E.type];E.precision!==null&&(f=i.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const te=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ae=te!==void 0?te.length:0;let he=0;j.morphAttributes.position!==void 0&&(he=1),j.morphAttributes.normal!==void 0&&(he=2),j.morphAttributes.color!==void 0&&(he=3);let Ve,K,ie,Ae;if(H){const mt=bn[H];Ve=mt.vertexShader,K=mt.fragmentShader}else Ve=E.vertexShader,K=E.fragmentShader,c.update(E),ie=c.getVertexShaderID(E),Ae=c.getFragmentShaderID(E);const de=r.getRenderTarget(),we=r.state.buffers.depth.getReversed(),Fe=U.isInstancedMesh===!0,Ke=U.isBatchedMesh===!0,yt=!!E.map,tt=!!E.matcap,At=!!J,P=!!E.aoMap,We=!!E.lightMap,Z=!!E.bumpMap,Qe=!!E.normalMap,oe=!!E.displacementMap,Ne=!!E.emissiveMap,xe=!!E.metalnessMap,w=!!E.roughnessMap,y=E.anisotropy>0,F=E.clearcoat>0,$=E.dispersion>0,ee=E.iridescence>0,q=E.sheen>0,Te=E.transmission>0,me=y&&!!E.anisotropyMap,Se=F&&!!E.clearcoatMap,ot=F&&!!E.clearcoatNormalMap,se=F&&!!E.clearcoatRoughnessMap,Me=ee&&!!E.iridescenceMap,Oe=ee&&!!E.iridescenceThicknessMap,Be=q&&!!E.sheenColorMap,Ee=q&&!!E.sheenRoughnessMap,st=!!E.specularMap,qe=!!E.specularColorMap,St=!!E.specularIntensityMap,D=Te&&!!E.transmissionMap,fe=Te&&!!E.thicknessMap,X=!!E.gradientMap,Q=!!E.alphaMap,_e=E.alphaTest>0,ge=!!E.alphaHash,Xe=!!E.extensions;let Ct=di;E.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(Ct=r.toneMapping);const Xt={shaderID:H,shaderType:E.type,shaderName:E.name,vertexShader:Ve,fragmentShader:K,defines:E.defines,customVertexShaderID:ie,customFragmentShaderID:Ae,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:Ke,batchingColor:Ke&&U._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&U.instanceColor!==null,instancingMorph:Fe&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:de===null?r.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:en,alphaToCoverage:!!E.alphaToCoverage,map:yt,matcap:tt,envMap:At,envMapMode:At&&J.mapping,envMapCubeUVHeight:k,aoMap:P,lightMap:We,bumpMap:Z,normalMap:Qe,displacementMap:d&&oe,emissiveMap:Ne,normalMapObjectSpace:Qe&&E.normalMapType===Xu,normalMapTangentSpace:Qe&&E.normalMapType===gh,metalnessMap:xe,roughnessMap:w,anisotropy:y,anisotropyMap:me,clearcoat:F,clearcoatMap:Se,clearcoatNormalMap:ot,clearcoatRoughnessMap:se,dispersion:$,iridescence:ee,iridescenceMap:Me,iridescenceThicknessMap:Oe,sheen:q,sheenColorMap:Be,sheenRoughnessMap:Ee,specularMap:st,specularColorMap:qe,specularIntensityMap:St,transmission:Te,transmissionMap:D,thicknessMap:fe,gradientMap:X,opaque:E.transparent===!1&&E.blending===os&&E.alphaToCoverage===!1,alphaMap:Q,alphaTest:_e,alphaHash:ge,combine:E.combine,mapUv:yt&&_(E.map.channel),aoMapUv:P&&_(E.aoMap.channel),lightMapUv:We&&_(E.lightMap.channel),bumpMapUv:Z&&_(E.bumpMap.channel),normalMapUv:Qe&&_(E.normalMap.channel),displacementMapUv:oe&&_(E.displacementMap.channel),emissiveMapUv:Ne&&_(E.emissiveMap.channel),metalnessMapUv:xe&&_(E.metalnessMap.channel),roughnessMapUv:w&&_(E.roughnessMap.channel),anisotropyMapUv:me&&_(E.anisotropyMap.channel),clearcoatMapUv:Se&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:ot&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&_(E.sheenRoughnessMap.channel),specularMapUv:st&&_(E.specularMap.channel),specularColorMapUv:qe&&_(E.specularColorMap.channel),specularIntensityMapUv:St&&_(E.specularIntensityMap.channel),transmissionMapUv:D&&_(E.transmissionMap.channel),thicknessMapUv:fe&&_(E.thicknessMap.channel),alphaMapUv:Q&&_(E.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Qe||y),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!j.attributes.uv&&(yt||Q),fog:!!V,useFog:E.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:we,skinning:U.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:he,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ct,decodeVideoTexture:yt&&E.map.isVideoTexture===!0&&rt.getTransfer(E.map.colorSpace)===xt,decodeVideoTextureEmissive:Ne&&E.emissiveMap.isVideoTexture===!0&&rt.getTransfer(E.emissiveMap.colorSpace)===xt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Rt,flipSided:E.side===Wt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Xe&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&E.extensions.multiDraw===!0||Ke)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function p(E){const S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(const I in E.defines)S.push(I),S.push(E.defines[I]);return E.isRawShaderMaterial===!1&&(v(S,E),M(S,E),S.push(r.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function v(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function M(E,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),E.push(o.mask)}function x(E){const S=g[E.type];let I;if(S){const B=bn[S];I=Bd.clone(B.uniforms)}else I=E.uniforms;return I}function b(E,S){let I;for(let B=0,U=h.length;B<U;B++){const V=h[B];if(V.cacheKey===S){I=V,++I.usedTimes;break}}return I===void 0&&(I=new J_(r,S,E,s),h.push(I)),I}function T(E){if(--E.usedTimes===0){const S=h.indexOf(E);h[S]=h[h.length-1],h.pop(),E.destroy()}}function R(E){c.remove(E)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:b,releaseProgram:T,releaseShaderCache:R,programs:h,dispose:C}}function n0(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,c){r.get(a)[o]=c}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function i0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Wl(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Xl(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(u,d,f,g,_,m){let p=r[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},r[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function o(u,d,f,g,_,m){const p=a(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(u,d,f,g,_,m){const p=a(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||i0),n.length>1&&n.sort(d||Wl),i.length>1&&i.sort(d||Wl)}function h(){for(let u=e,d=r.length;u<d;u++){const f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:o,unshift:c,finish:h,sort:l}}function s0(){let r=new WeakMap;function e(n,i){const s=r.get(n);let a;return s===void 0?(a=new Xl,r.set(n,[a])):i>=s.length?(a=new Xl,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function r0(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Le};break;case"SpotLight":t={position:new L,direction:new L,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new L,halfWidth:new L,halfHeight:new L};break}return r[e.id]=t,t}}}function a0(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let o0=0;function c0(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function l0(r){const e=new r0,t=a0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const i=new L,s=new He,a=new He;function o(l){let h=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,v=0,M=0,x=0,b=0,T=0,R=0;l.sort(c0);for(let E=0,S=l.length;E<S;E++){const I=l[E],B=I.color,U=I.intensity,V=I.distance,j=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=B.r*U,u+=B.g*U,d+=B.b*U;else if(I.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(I.sh.coefficients[W],U);R++}else if(I.isDirectionalLight){const W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const J=I.shadow,k=t.get(I);k.shadowIntensity=J.intensity,k.shadowBias=J.bias,k.shadowNormalBias=J.normalBias,k.shadowRadius=J.radius,k.shadowMapSize=J.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=j,n.directionalShadowMatrix[f]=I.shadow.matrix,v++}n.directional[f]=W,f++}else if(I.isSpotLight){const W=e.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(B).multiplyScalar(U),W.distance=V,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,n.spot[_]=W;const J=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,J.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[_]=J.matrix,I.castShadow){const k=t.get(I);k.shadowIntensity=J.intensity,k.shadowBias=J.bias,k.shadowNormalBias=J.normalBias,k.shadowRadius=J.radius,k.shadowMapSize=J.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=j,x++}_++}else if(I.isRectAreaLight){const W=e.get(I);W.color.copy(B).multiplyScalar(U),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=W,m++}else if(I.isPointLight){const W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){const J=I.shadow,k=t.get(I);k.shadowIntensity=J.intensity,k.shadowBias=J.bias,k.shadowNormalBias=J.normalBias,k.shadowRadius=J.radius,k.shadowMapSize=J.mapSize,k.shadowCameraNear=J.camera.near,k.shadowCameraFar=J.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=I.shadow.matrix,M++}n.point[g]=W,g++}else if(I.isHemisphereLight){const W=e.get(I);W.skyColor.copy(I.color).multiplyScalar(U),W.groundColor.copy(I.groundColor).multiplyScalar(U),n.hemi[p]=W,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==v||C.numPointShadows!==M||C.numSpotShadows!==x||C.numSpotMaps!==b||C.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+b-T,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,C.directionalLength=f,C.pointLength=g,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=v,C.numPointShadows=M,C.numSpotShadows=x,C.numSpotMaps=b,C.numLightProbes=R,n.version=o0++)}function c(l,h){let u=0,d=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){const M=l[p];if(M.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),u++}else if(M.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),a.identity(),s.copy(M.matrixWorld),s.premultiply(m),a.extractRotation(s),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:n}}function Yl(r){const e=new l0(r),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function h0(r){let e=new WeakMap;function t(i,s=0){const a=e.get(i);let o;return a===void 0?(o=new Yl(r),e.set(i,[o])):s>=a.length?(o=new Yl(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const u0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function f0(r,e,t){let n=new oc;const i=new le,s=new le,a=new dt,o=new ff({depthPacking:Wu}),c=new pf,l={},h=t.maxTextureSize,u={[Jn]:Wt,[Wt]:Jn,[Rt]:Rt},d=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:u0,fragmentShader:d0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Pt;g.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new re(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=th;let p=this.type;this.render=function(T,R,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const E=r.getRenderTarget(),S=r.getActiveCubeFace(),I=r.getActiveMipmapLevel(),B=r.state;B.setBlending(ui),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const U=p!==Vn&&this.type===Vn,V=p===Vn&&this.type!==Vn;for(let j=0,W=T.length;j<W;j++){const J=T[j],k=J.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);const H=k.getFrameExtents();if(i.multiply(H),s.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/H.x),i.x=s.x*H.x,k.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/H.y),i.y=s.y*H.y,k.mapSize.y=s.y)),k.map===null||U===!0||V===!0){const ae=this.type!==Vn?{minFilter:Qt,magFilter:Qt}:{};k.map!==null&&k.map.dispose(),k.map=new Di(i.x,i.y,ae),k.map.texture.name=J.name+".shadowMap",k.camera.updateProjectionMatrix()}r.setRenderTarget(k.map),r.clear();const te=k.getViewportCount();for(let ae=0;ae<te;ae++){const he=k.getViewport(ae);a.set(s.x*he.x,s.y*he.y,s.x*he.z,s.y*he.w),B.viewport(a),k.updateMatrices(J,ae),n=k.getFrustum(),x(R,C,k.camera,J,this.type)}k.isPointLightShadow!==!0&&this.type===Vn&&v(k,C),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(E,S,I)};function v(T,R){const C=e.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Di(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(R,null,C,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(R,null,C,f,_,null)}function M(T,R,C,E){let S=null;const I=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)S=I;else if(S=C.isPointLight===!0?c:o,r.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const B=S.uuid,U=R.uuid;let V=l[B];V===void 0&&(V={},l[B]=V);let j=V[U];j===void 0&&(j=S.clone(),V[U]=j,R.addEventListener("dispose",b)),S=j}if(S.visible=R.visible,S.wireframe=R.wireframe,E===Vn?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:u[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const B=r.properties.get(S);B.light=C}return S}function x(T,R,C,E,S){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===Vn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);const U=e.update(T),V=T.material;if(Array.isArray(V)){const j=U.groups;for(let W=0,J=j.length;W<J;W++){const k=j[W],H=V[k.materialIndex];if(H&&H.visible){const te=M(T,H,E,S);T.onBeforeShadow(r,T,R,C,U,te,k),r.renderBufferDirect(C,null,U,te,T,k),T.onAfterShadow(r,T,R,C,U,te,k)}}}else if(V.visible){const j=M(T,V,E,S);T.onBeforeShadow(r,T,R,C,U,j,null),r.renderBufferDirect(C,null,U,j,T,null),T.onAfterShadow(r,T,R,C,U,j,null)}}const B=T.children;for(let U=0,V=B.length;U<V;U++)x(B[U],R,C,E,S)}function b(T){T.target.removeEventListener("dispose",b);for(const C in l){const E=l[C],S=T.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}const p0={[ao]:oo,[co]:uo,[lo]:fo,[ds]:ho,[oo]:ao,[uo]:co,[fo]:lo,[ho]:ds};function m0(r,e){function t(){let D=!1;const fe=new dt;let X=null;const Q=new dt(0,0,0,0);return{setMask:function(_e){X!==_e&&!D&&(r.colorMask(_e,_e,_e,_e),X=_e)},setLocked:function(_e){D=_e},setClear:function(_e,ge,Xe,Ct,Xt){Xt===!0&&(_e*=Ct,ge*=Ct,Xe*=Ct),fe.set(_e,ge,Xe,Ct),Q.equals(fe)===!1&&(r.clearColor(_e,ge,Xe,Ct),Q.copy(fe))},reset:function(){D=!1,X=null,Q.set(-1,0,0,0)}}}function n(){let D=!1,fe=!1,X=null,Q=null,_e=null;return{setReversed:function(ge){if(fe!==ge){const Xe=e.get("EXT_clip_control");fe?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT);const Ct=_e;_e=null,this.setClear(Ct)}fe=ge},getReversed:function(){return fe},setTest:function(ge){ge?de(r.DEPTH_TEST):we(r.DEPTH_TEST)},setMask:function(ge){X!==ge&&!D&&(r.depthMask(ge),X=ge)},setFunc:function(ge){if(fe&&(ge=p0[ge]),Q!==ge){switch(ge){case ao:r.depthFunc(r.NEVER);break;case oo:r.depthFunc(r.ALWAYS);break;case co:r.depthFunc(r.LESS);break;case ds:r.depthFunc(r.LEQUAL);break;case lo:r.depthFunc(r.EQUAL);break;case ho:r.depthFunc(r.GEQUAL);break;case uo:r.depthFunc(r.GREATER);break;case fo:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Q=ge}},setLocked:function(ge){D=ge},setClear:function(ge){_e!==ge&&(fe&&(ge=1-ge),r.clearDepth(ge),_e=ge)},reset:function(){D=!1,X=null,Q=null,_e=null,fe=!1}}}function i(){let D=!1,fe=null,X=null,Q=null,_e=null,ge=null,Xe=null,Ct=null,Xt=null;return{setTest:function(mt){D||(mt?de(r.STENCIL_TEST):we(r.STENCIL_TEST))},setMask:function(mt){fe!==mt&&!D&&(r.stencilMask(mt),fe=mt)},setFunc:function(mt,mn,Fn){(X!==mt||Q!==mn||_e!==Fn)&&(r.stencilFunc(mt,mn,Fn),X=mt,Q=mn,_e=Fn)},setOp:function(mt,mn,Fn){(ge!==mt||Xe!==mn||Ct!==Fn)&&(r.stencilOp(mt,mn,Fn),ge=mt,Xe=mn,Ct=Fn)},setLocked:function(mt){D=mt},setClear:function(mt){Xt!==mt&&(r.clearStencil(mt),Xt=mt)},reset:function(){D=!1,fe=null,X=null,Q=null,_e=null,ge=null,Xe=null,Ct=null,Xt=null}}}const s=new t,a=new n,o=new i,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,v=null,M=null,x=null,b=null,T=null,R=new Le(0,0,0),C=0,E=!1,S=null,I=null,B=null,U=null,V=null;const j=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,J=0;const k=r.getParameter(r.VERSION);k.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(k)[1]),W=J>=1):k.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),W=J>=2);let H=null,te={};const ae=r.getParameter(r.SCISSOR_BOX),he=r.getParameter(r.VIEWPORT),Ve=new dt().fromArray(ae),K=new dt().fromArray(he);function ie(D,fe,X,Q){const _e=new Uint8Array(4),ge=r.createTexture();r.bindTexture(D,ge),r.texParameteri(D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(D,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Xe=0;Xe<X;Xe++)D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY?r.texImage3D(fe,0,r.RGBA,1,1,Q,0,r.RGBA,r.UNSIGNED_BYTE,_e):r.texImage2D(fe+Xe,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,_e);return ge}const Ae={};Ae[r.TEXTURE_2D]=ie(r.TEXTURE_2D,r.TEXTURE_2D,1),Ae[r.TEXTURE_CUBE_MAP]=ie(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[r.TEXTURE_2D_ARRAY]=ie(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ae[r.TEXTURE_3D]=ie(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(r.DEPTH_TEST),a.setFunc(ds),Z(!1),Qe(Rc),de(r.CULL_FACE),P(ui);function de(D){h[D]!==!0&&(r.enable(D),h[D]=!0)}function we(D){h[D]!==!1&&(r.disable(D),h[D]=!1)}function Fe(D,fe){return u[D]!==fe?(r.bindFramebuffer(D,fe),u[D]=fe,D===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=fe),D===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=fe),!0):!1}function Ke(D,fe){let X=f,Q=!1;if(D){X=d.get(fe),X===void 0&&(X=[],d.set(fe,X));const _e=D.textures;if(X.length!==_e.length||X[0]!==r.COLOR_ATTACHMENT0){for(let ge=0,Xe=_e.length;ge<Xe;ge++)X[ge]=r.COLOR_ATTACHMENT0+ge;X.length=_e.length,Q=!0}}else X[0]!==r.BACK&&(X[0]=r.BACK,Q=!0);Q&&r.drawBuffers(X)}function yt(D){return g!==D?(r.useProgram(D),g=D,!0):!1}const tt={[wi]:r.FUNC_ADD,[mu]:r.FUNC_SUBTRACT,[gu]:r.FUNC_REVERSE_SUBTRACT};tt[_u]=r.MIN,tt[xu]=r.MAX;const At={[vu]:r.ZERO,[Su]:r.ONE,[Mu]:r.SRC_COLOR,[so]:r.SRC_ALPHA,[wu]:r.SRC_ALPHA_SATURATE,[Tu]:r.DST_COLOR,[yu]:r.DST_ALPHA,[Eu]:r.ONE_MINUS_SRC_COLOR,[ro]:r.ONE_MINUS_SRC_ALPHA,[Ru]:r.ONE_MINUS_DST_COLOR,[Au]:r.ONE_MINUS_DST_ALPHA,[bu]:r.CONSTANT_COLOR,[Cu]:r.ONE_MINUS_CONSTANT_COLOR,[Lu]:r.CONSTANT_ALPHA,[Iu]:r.ONE_MINUS_CONSTANT_ALPHA};function P(D,fe,X,Q,_e,ge,Xe,Ct,Xt,mt){if(D===ui){_===!0&&(we(r.BLEND),_=!1);return}if(_===!1&&(de(r.BLEND),_=!0),D!==pu){if(D!==m||mt!==E){if((p!==wi||x!==wi)&&(r.blendEquation(r.FUNC_ADD),p=wi,x=wi),mt)switch(D){case os:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ut:r.blendFunc(r.ONE,r.ONE);break;case wc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case bc:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case os:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ut:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case wc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case bc:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}v=null,M=null,b=null,T=null,R.set(0,0,0),C=0,m=D,E=mt}return}_e=_e||fe,ge=ge||X,Xe=Xe||Q,(fe!==p||_e!==x)&&(r.blendEquationSeparate(tt[fe],tt[_e]),p=fe,x=_e),(X!==v||Q!==M||ge!==b||Xe!==T)&&(r.blendFuncSeparate(At[X],At[Q],At[ge],At[Xe]),v=X,M=Q,b=ge,T=Xe),(Ct.equals(R)===!1||Xt!==C)&&(r.blendColor(Ct.r,Ct.g,Ct.b,Xt),R.copy(Ct),C=Xt),m=D,E=!1}function We(D,fe){D.side===Rt?we(r.CULL_FACE):de(r.CULL_FACE);let X=D.side===Wt;fe&&(X=!X),Z(X),D.blending===os&&D.transparent===!1?P(ui):P(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);const Q=D.stencilWrite;o.setTest(Q),Q&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ne(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?de(r.SAMPLE_ALPHA_TO_COVERAGE):we(r.SAMPLE_ALPHA_TO_COVERAGE)}function Z(D){S!==D&&(D?r.frontFace(r.CW):r.frontFace(r.CCW),S=D)}function Qe(D){D!==uu?(de(r.CULL_FACE),D!==I&&(D===Rc?r.cullFace(r.BACK):D===du?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):we(r.CULL_FACE),I=D}function oe(D){D!==B&&(W&&r.lineWidth(D),B=D)}function Ne(D,fe,X){D?(de(r.POLYGON_OFFSET_FILL),(U!==fe||V!==X)&&(r.polygonOffset(fe,X),U=fe,V=X)):we(r.POLYGON_OFFSET_FILL)}function xe(D){D?de(r.SCISSOR_TEST):we(r.SCISSOR_TEST)}function w(D){D===void 0&&(D=r.TEXTURE0+j-1),H!==D&&(r.activeTexture(D),H=D)}function y(D,fe,X){X===void 0&&(H===null?X=r.TEXTURE0+j-1:X=H);let Q=te[X];Q===void 0&&(Q={type:void 0,texture:void 0},te[X]=Q),(Q.type!==D||Q.texture!==fe)&&(H!==X&&(r.activeTexture(X),H=X),r.bindTexture(D,fe||Ae[D]),Q.type=D,Q.texture=fe)}function F(){const D=te[H];D!==void 0&&D.type!==void 0&&(r.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function $(){try{r.compressedTexImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ee(){try{r.compressedTexImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{r.texSubImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Te(){try{r.texSubImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function me(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Se(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ot(){try{r.texStorage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function se(){try{r.texStorage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Me(){try{r.texImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Oe(){try{r.texImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Be(D){Ve.equals(D)===!1&&(r.scissor(D.x,D.y,D.z,D.w),Ve.copy(D))}function Ee(D){K.equals(D)===!1&&(r.viewport(D.x,D.y,D.z,D.w),K.copy(D))}function st(D,fe){let X=l.get(fe);X===void 0&&(X=new WeakMap,l.set(fe,X));let Q=X.get(D);Q===void 0&&(Q=r.getUniformBlockIndex(fe,D.name),X.set(D,Q))}function qe(D,fe){const Q=l.get(fe).get(D);c.get(fe)!==Q&&(r.uniformBlockBinding(fe,Q,D.__bindingPointIndex),c.set(fe,Q))}function St(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},H=null,te={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,v=null,M=null,x=null,b=null,T=null,R=new Le(0,0,0),C=0,E=!1,S=null,I=null,B=null,U=null,V=null,Ve.set(0,0,r.canvas.width,r.canvas.height),K.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:de,disable:we,bindFramebuffer:Fe,drawBuffers:Ke,useProgram:yt,setBlending:P,setMaterial:We,setFlipSided:Z,setCullFace:Qe,setLineWidth:oe,setPolygonOffset:Ne,setScissorTest:xe,activeTexture:w,bindTexture:y,unbindTexture:F,compressedTexImage2D:$,compressedTexImage3D:ee,texImage2D:Me,texImage3D:Oe,updateUBOMapping:st,uniformBlockBinding:qe,texStorage2D:ot,texStorage3D:se,texSubImage2D:q,texSubImage3D:Te,compressedTexSubImage2D:me,compressedTexSubImage3D:Se,scissor:Be,viewport:Ee,reset:St}}function g0(r,e,t,n,i,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new le,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,y){return f?new OffscreenCanvas(w,y):Js("canvas")}function _(w,y,F){let $=1;const ee=xe(w);if((ee.width>F||ee.height>F)&&($=F/Math.max(ee.width,ee.height)),$<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const q=Math.floor($*ee.width),Te=Math.floor($*ee.height);u===void 0&&(u=g(q,Te));const me=y?g(q,Te):u;return me.width=q,me.height=Te,me.getContext("2d").drawImage(w,0,0,q,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+q+"x"+Te+")."),me}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){r.generateMipmap(w)}function v(w){return w.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?r.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(w,y,F,$,ee=!1){if(w!==null){if(r[w]!==void 0)return r[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let q=y;if(y===r.RED&&(F===r.FLOAT&&(q=r.R32F),F===r.HALF_FLOAT&&(q=r.R16F),F===r.UNSIGNED_BYTE&&(q=r.R8)),y===r.RED_INTEGER&&(F===r.UNSIGNED_BYTE&&(q=r.R8UI),F===r.UNSIGNED_SHORT&&(q=r.R16UI),F===r.UNSIGNED_INT&&(q=r.R32UI),F===r.BYTE&&(q=r.R8I),F===r.SHORT&&(q=r.R16I),F===r.INT&&(q=r.R32I)),y===r.RG&&(F===r.FLOAT&&(q=r.RG32F),F===r.HALF_FLOAT&&(q=r.RG16F),F===r.UNSIGNED_BYTE&&(q=r.RG8)),y===r.RG_INTEGER&&(F===r.UNSIGNED_BYTE&&(q=r.RG8UI),F===r.UNSIGNED_SHORT&&(q=r.RG16UI),F===r.UNSIGNED_INT&&(q=r.RG32UI),F===r.BYTE&&(q=r.RG8I),F===r.SHORT&&(q=r.RG16I),F===r.INT&&(q=r.RG32I)),y===r.RGB_INTEGER&&(F===r.UNSIGNED_BYTE&&(q=r.RGB8UI),F===r.UNSIGNED_SHORT&&(q=r.RGB16UI),F===r.UNSIGNED_INT&&(q=r.RGB32UI),F===r.BYTE&&(q=r.RGB8I),F===r.SHORT&&(q=r.RGB16I),F===r.INT&&(q=r.RGB32I)),y===r.RGBA_INTEGER&&(F===r.UNSIGNED_BYTE&&(q=r.RGBA8UI),F===r.UNSIGNED_SHORT&&(q=r.RGBA16UI),F===r.UNSIGNED_INT&&(q=r.RGBA32UI),F===r.BYTE&&(q=r.RGBA8I),F===r.SHORT&&(q=r.RGBA16I),F===r.INT&&(q=r.RGBA32I)),y===r.RGB&&F===r.UNSIGNED_INT_5_9_9_9_REV&&(q=r.RGB9_E5),y===r.RGBA){const Te=ee?Jr:rt.getTransfer($);F===r.FLOAT&&(q=r.RGBA32F),F===r.HALF_FLOAT&&(q=r.RGBA16F),F===r.UNSIGNED_BYTE&&(q=Te===xt?r.SRGB8_ALPHA8:r.RGBA8),F===r.UNSIGNED_SHORT_4_4_4_4&&(q=r.RGBA4),F===r.UNSIGNED_SHORT_5_5_5_1&&(q=r.RGB5_A1)}return(q===r.R16F||q===r.R32F||q===r.RG16F||q===r.RG32F||q===r.RGBA16F||q===r.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function x(w,y){let F;return w?y===null||y===Pi||y===ms?F=r.DEPTH24_STENCIL8:y===En?F=r.DEPTH32F_STENCIL8:y===qs&&(F=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Pi||y===ms?F=r.DEPTH_COMPONENT24:y===En?F=r.DEPTH_COMPONENT32F:y===qs&&(F=r.DEPTH_COMPONENT16),F}function b(w,y){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==Qt&&w.minFilter!==on?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function T(w){const y=w.target;y.removeEventListener("dispose",T),C(y),y.isVideoTexture&&h.delete(y)}function R(w){const y=w.target;y.removeEventListener("dispose",R),S(y)}function C(w){const y=n.get(w);if(y.__webglInit===void 0)return;const F=w.source,$=d.get(F);if($){const ee=$[y.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&E(w),Object.keys($).length===0&&d.delete(F)}n.remove(w)}function E(w){const y=n.get(w);r.deleteTexture(y.__webglTexture);const F=w.source,$=d.get(F);delete $[y.__cacheKey],a.memory.textures--}function S(w){const y=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(y.__webglFramebuffer[$]))for(let ee=0;ee<y.__webglFramebuffer[$].length;ee++)r.deleteFramebuffer(y.__webglFramebuffer[$][ee]);else r.deleteFramebuffer(y.__webglFramebuffer[$]);y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer[$])}else{if(Array.isArray(y.__webglFramebuffer))for(let $=0;$<y.__webglFramebuffer.length;$++)r.deleteFramebuffer(y.__webglFramebuffer[$]);else r.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&r.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let $=0;$<y.__webglColorRenderbuffer.length;$++)y.__webglColorRenderbuffer[$]&&r.deleteRenderbuffer(y.__webglColorRenderbuffer[$]);y.__webglDepthRenderbuffer&&r.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const F=w.textures;for(let $=0,ee=F.length;$<ee;$++){const q=n.get(F[$]);q.__webglTexture&&(r.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(F[$])}n.remove(w)}let I=0;function B(){I=0}function U(){const w=I;return w>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+i.maxTextures),I+=1,w}function V(w){const y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function j(w,y){const F=n.get(w);if(w.isVideoTexture&&oe(w),w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){const $=w.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(F,w,y);return}}t.bindTexture(r.TEXTURE_2D,F.__webglTexture,r.TEXTURE0+y)}function W(w,y){const F=n.get(w);if(w.version>0&&F.__version!==w.version){K(F,w,y);return}t.bindTexture(r.TEXTURE_2D_ARRAY,F.__webglTexture,r.TEXTURE0+y)}function J(w,y){const F=n.get(w);if(w.version>0&&F.__version!==w.version){K(F,w,y);return}t.bindTexture(r.TEXTURE_3D,F.__webglTexture,r.TEXTURE0+y)}function k(w,y){const F=n.get(w);if(w.version>0&&F.__version!==w.version){ie(F,w,y);return}t.bindTexture(r.TEXTURE_CUBE_MAP,F.__webglTexture,r.TEXTURE0+y)}const H={[Tn]:r.REPEAT,[Kn]:r.CLAMP_TO_EDGE,[jr]:r.MIRRORED_REPEAT},te={[Qt]:r.NEAREST,[rh]:r.NEAREST_MIPMAP_NEAREST,[Gs]:r.NEAREST_MIPMAP_LINEAR,[on]:r.LINEAR,[Hr]:r.LINEAR_MIPMAP_NEAREST,[qn]:r.LINEAR_MIPMAP_LINEAR},ae={[Yu]:r.NEVER,[$u]:r.ALWAYS,[Ku]:r.LESS,[_h]:r.LEQUAL,[qu]:r.EQUAL,[Ju]:r.GEQUAL,[Zu]:r.GREATER,[ju]:r.NOTEQUAL};function he(w,y){if(y.type===En&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===on||y.magFilter===Hr||y.magFilter===Gs||y.magFilter===qn||y.minFilter===on||y.minFilter===Hr||y.minFilter===Gs||y.minFilter===qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(w,r.TEXTURE_WRAP_S,H[y.wrapS]),r.texParameteri(w,r.TEXTURE_WRAP_T,H[y.wrapT]),(w===r.TEXTURE_3D||w===r.TEXTURE_2D_ARRAY)&&r.texParameteri(w,r.TEXTURE_WRAP_R,H[y.wrapR]),r.texParameteri(w,r.TEXTURE_MAG_FILTER,te[y.magFilter]),r.texParameteri(w,r.TEXTURE_MIN_FILTER,te[y.minFilter]),y.compareFunction&&(r.texParameteri(w,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(w,r.TEXTURE_COMPARE_FUNC,ae[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Qt||y.minFilter!==Gs&&y.minFilter!==qn||y.type===En&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const F=e.get("EXT_texture_filter_anisotropic");r.texParameterf(w,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Ve(w,y){let F=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",T));const $=y.source;let ee=d.get($);ee===void 0&&(ee={},d.set($,ee));const q=V(y);if(q!==w.__cacheKey){ee[q]===void 0&&(ee[q]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,F=!0),ee[q].usedTimes++;const Te=ee[w.__cacheKey];Te!==void 0&&(ee[w.__cacheKey].usedTimes--,Te.usedTimes===0&&E(y)),w.__cacheKey=q,w.__webglTexture=ee[q].texture}return F}function K(w,y,F){let $=r.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&($=r.TEXTURE_2D_ARRAY),y.isData3DTexture&&($=r.TEXTURE_3D);const ee=Ve(w,y),q=y.source;t.bindTexture($,w.__webglTexture,r.TEXTURE0+F);const Te=n.get(q);if(q.version!==Te.__version||ee===!0){t.activeTexture(r.TEXTURE0+F);const me=rt.getPrimaries(rt.workingColorSpace),Se=y.colorSpace===oi?null:rt.getPrimaries(y.colorSpace),ot=y.colorSpace===oi||me===Se?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let se=_(y.image,!1,i.maxTextureSize);se=Ne(y,se);const Me=s.convert(y.format,y.colorSpace),Oe=s.convert(y.type);let Be=M(y.internalFormat,Me,Oe,y.colorSpace,y.isVideoTexture);he($,y);let Ee;const st=y.mipmaps,qe=y.isVideoTexture!==!0,St=Te.__version===void 0||ee===!0,D=q.dataReady,fe=b(y,se);if(y.isDepthTexture)Be=x(y.format===gs,y.type),St&&(qe?t.texStorage2D(r.TEXTURE_2D,1,Be,se.width,se.height):t.texImage2D(r.TEXTURE_2D,0,Be,se.width,se.height,0,Me,Oe,null));else if(y.isDataTexture)if(st.length>0){qe&&St&&t.texStorage2D(r.TEXTURE_2D,fe,Be,st[0].width,st[0].height);for(let X=0,Q=st.length;X<Q;X++)Ee=st[X],qe?D&&t.texSubImage2D(r.TEXTURE_2D,X,0,0,Ee.width,Ee.height,Me,Oe,Ee.data):t.texImage2D(r.TEXTURE_2D,X,Be,Ee.width,Ee.height,0,Me,Oe,Ee.data);y.generateMipmaps=!1}else qe?(St&&t.texStorage2D(r.TEXTURE_2D,fe,Be,se.width,se.height),D&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,se.width,se.height,Me,Oe,se.data)):t.texImage2D(r.TEXTURE_2D,0,Be,se.width,se.height,0,Me,Oe,se.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){qe&&St&&t.texStorage3D(r.TEXTURE_2D_ARRAY,fe,Be,st[0].width,st[0].height,se.depth);for(let X=0,Q=st.length;X<Q;X++)if(Ee=st[X],y.format!==pn)if(Me!==null)if(qe){if(D)if(y.layerUpdates.size>0){const _e=yl(Ee.width,Ee.height,y.format,y.type);for(const ge of y.layerUpdates){const Xe=Ee.data.subarray(ge*_e/Ee.data.BYTES_PER_ELEMENT,(ge+1)*_e/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,X,0,0,ge,Ee.width,Ee.height,1,Me,Xe)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,X,0,0,0,Ee.width,Ee.height,se.depth,Me,Ee.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,X,Be,Ee.width,Ee.height,se.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qe?D&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,X,0,0,0,Ee.width,Ee.height,se.depth,Me,Oe,Ee.data):t.texImage3D(r.TEXTURE_2D_ARRAY,X,Be,Ee.width,Ee.height,se.depth,0,Me,Oe,Ee.data)}else{qe&&St&&t.texStorage2D(r.TEXTURE_2D,fe,Be,st[0].width,st[0].height);for(let X=0,Q=st.length;X<Q;X++)Ee=st[X],y.format!==pn?Me!==null?qe?D&&t.compressedTexSubImage2D(r.TEXTURE_2D,X,0,0,Ee.width,Ee.height,Me,Ee.data):t.compressedTexImage2D(r.TEXTURE_2D,X,Be,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qe?D&&t.texSubImage2D(r.TEXTURE_2D,X,0,0,Ee.width,Ee.height,Me,Oe,Ee.data):t.texImage2D(r.TEXTURE_2D,X,Be,Ee.width,Ee.height,0,Me,Oe,Ee.data)}else if(y.isDataArrayTexture)if(qe){if(St&&t.texStorage3D(r.TEXTURE_2D_ARRAY,fe,Be,se.width,se.height,se.depth),D)if(y.layerUpdates.size>0){const X=yl(se.width,se.height,y.format,y.type);for(const Q of y.layerUpdates){const _e=se.data.subarray(Q*X/se.data.BYTES_PER_ELEMENT,(Q+1)*X/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Q,se.width,se.height,1,Me,Oe,_e)}y.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Me,Oe,se.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Be,se.width,se.height,se.depth,0,Me,Oe,se.data);else if(y.isData3DTexture)qe?(St&&t.texStorage3D(r.TEXTURE_3D,fe,Be,se.width,se.height,se.depth),D&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Me,Oe,se.data)):t.texImage3D(r.TEXTURE_3D,0,Be,se.width,se.height,se.depth,0,Me,Oe,se.data);else if(y.isFramebufferTexture){if(St)if(qe)t.texStorage2D(r.TEXTURE_2D,fe,Be,se.width,se.height);else{let X=se.width,Q=se.height;for(let _e=0;_e<fe;_e++)t.texImage2D(r.TEXTURE_2D,_e,Be,X,Q,0,Me,Oe,null),X>>=1,Q>>=1}}else if(st.length>0){if(qe&&St){const X=xe(st[0]);t.texStorage2D(r.TEXTURE_2D,fe,Be,X.width,X.height)}for(let X=0,Q=st.length;X<Q;X++)Ee=st[X],qe?D&&t.texSubImage2D(r.TEXTURE_2D,X,0,0,Me,Oe,Ee):t.texImage2D(r.TEXTURE_2D,X,Be,Me,Oe,Ee);y.generateMipmaps=!1}else if(qe){if(St){const X=xe(se);t.texStorage2D(r.TEXTURE_2D,fe,Be,X.width,X.height)}D&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Me,Oe,se)}else t.texImage2D(r.TEXTURE_2D,0,Be,Me,Oe,se);m(y)&&p($),Te.__version=q.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function ie(w,y,F){if(y.image.length!==6)return;const $=Ve(w,y),ee=y.source;t.bindTexture(r.TEXTURE_CUBE_MAP,w.__webglTexture,r.TEXTURE0+F);const q=n.get(ee);if(ee.version!==q.__version||$===!0){t.activeTexture(r.TEXTURE0+F);const Te=rt.getPrimaries(rt.workingColorSpace),me=y.colorSpace===oi?null:rt.getPrimaries(y.colorSpace),Se=y.colorSpace===oi||Te===me?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);const ot=y.isCompressedTexture||y.image[0].isCompressedTexture,se=y.image[0]&&y.image[0].isDataTexture,Me=[];for(let Q=0;Q<6;Q++)!ot&&!se?Me[Q]=_(y.image[Q],!0,i.maxCubemapSize):Me[Q]=se?y.image[Q].image:y.image[Q],Me[Q]=Ne(y,Me[Q]);const Oe=Me[0],Be=s.convert(y.format,y.colorSpace),Ee=s.convert(y.type),st=M(y.internalFormat,Be,Ee,y.colorSpace),qe=y.isVideoTexture!==!0,St=q.__version===void 0||$===!0,D=ee.dataReady;let fe=b(y,Oe);he(r.TEXTURE_CUBE_MAP,y);let X;if(ot){qe&&St&&t.texStorage2D(r.TEXTURE_CUBE_MAP,fe,st,Oe.width,Oe.height);for(let Q=0;Q<6;Q++){X=Me[Q].mipmaps;for(let _e=0;_e<X.length;_e++){const ge=X[_e];y.format!==pn?Be!==null?qe?D&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e,0,0,ge.width,ge.height,Be,ge.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e,st,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?D&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e,0,0,ge.width,ge.height,Be,Ee,ge.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e,st,ge.width,ge.height,0,Be,Ee,ge.data)}}}else{if(X=y.mipmaps,qe&&St){X.length>0&&fe++;const Q=xe(Me[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,fe,st,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(se){qe?D&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Me[Q].width,Me[Q].height,Be,Ee,Me[Q].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,st,Me[Q].width,Me[Q].height,0,Be,Ee,Me[Q].data);for(let _e=0;_e<X.length;_e++){const Xe=X[_e].image[Q].image;qe?D&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e+1,0,0,Xe.width,Xe.height,Be,Ee,Xe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e+1,st,Xe.width,Xe.height,0,Be,Ee,Xe.data)}}else{qe?D&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Be,Ee,Me[Q]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,st,Be,Ee,Me[Q]);for(let _e=0;_e<X.length;_e++){const ge=X[_e];qe?D&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e+1,0,0,Be,Ee,ge.image[Q]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e+1,st,Be,Ee,ge.image[Q])}}}m(y)&&p(r.TEXTURE_CUBE_MAP),q.__version=ee.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function Ae(w,y,F,$,ee,q){const Te=s.convert(F.format,F.colorSpace),me=s.convert(F.type),Se=M(F.internalFormat,Te,me,F.colorSpace),ot=n.get(y),se=n.get(F);if(se.__renderTarget=y,!ot.__hasExternalTextures){const Me=Math.max(1,y.width>>q),Oe=Math.max(1,y.height>>q);ee===r.TEXTURE_3D||ee===r.TEXTURE_2D_ARRAY?t.texImage3D(ee,q,Se,Me,Oe,y.depth,0,Te,me,null):t.texImage2D(ee,q,Se,Me,Oe,0,Te,me,null)}t.bindFramebuffer(r.FRAMEBUFFER,w),Qe(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,$,ee,se.__webglTexture,0,Z(y)):(ee===r.TEXTURE_2D||ee>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,$,ee,se.__webglTexture,q),t.bindFramebuffer(r.FRAMEBUFFER,null)}function de(w,y,F){if(r.bindRenderbuffer(r.RENDERBUFFER,w),y.depthBuffer){const $=y.depthTexture,ee=$&&$.isDepthTexture?$.type:null,q=x(y.stencilBuffer,ee),Te=y.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,me=Z(y);Qe(y)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,me,q,y.width,y.height):F?r.renderbufferStorageMultisample(r.RENDERBUFFER,me,q,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,q,y.width,y.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Te,r.RENDERBUFFER,w)}else{const $=y.textures;for(let ee=0;ee<$.length;ee++){const q=$[ee],Te=s.convert(q.format,q.colorSpace),me=s.convert(q.type),Se=M(q.internalFormat,Te,me,q.colorSpace),ot=Z(y);F&&Qe(y)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ot,Se,y.width,y.height):Qe(y)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ot,Se,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,Se,y.width,y.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function we(w,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(y.depthTexture);$.__renderTarget=y,(!$.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),j(y.depthTexture,0);const ee=$.__webglTexture,q=Z(y);if(y.depthTexture.format===cs)Qe(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ee,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ee,0);else if(y.depthTexture.format===gs)Qe(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ee,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Fe(w){const y=n.get(w),F=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){const $=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),$){const ee=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,$.removeEventListener("dispose",ee)};$.addEventListener("dispose",ee),y.__depthDisposeCallback=ee}y.__boundDepthTexture=$}if(w.depthTexture&&!y.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");we(y.__webglFramebuffer,w)}else if(F){y.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[$]),y.__webglDepthbuffer[$]===void 0)y.__webglDepthbuffer[$]=r.createRenderbuffer(),de(y.__webglDepthbuffer[$],w,!1);else{const ee=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,q=y.__webglDepthbuffer[$];r.bindRenderbuffer(r.RENDERBUFFER,q),r.framebufferRenderbuffer(r.FRAMEBUFFER,ee,r.RENDERBUFFER,q)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=r.createRenderbuffer(),de(y.__webglDepthbuffer,w,!1);else{const $=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ee=y.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ee),r.framebufferRenderbuffer(r.FRAMEBUFFER,$,r.RENDERBUFFER,ee)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ke(w,y,F){const $=n.get(w);y!==void 0&&Ae($.__webglFramebuffer,w,w.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),F!==void 0&&Fe(w)}function yt(w){const y=w.texture,F=n.get(w),$=n.get(y);w.addEventListener("dispose",R);const ee=w.textures,q=w.isWebGLCubeRenderTarget===!0,Te=ee.length>1;if(Te||($.__webglTexture===void 0&&($.__webglTexture=r.createTexture()),$.__version=y.version,a.memory.textures++),q){F.__webglFramebuffer=[];for(let me=0;me<6;me++)if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer[me]=[];for(let Se=0;Se<y.mipmaps.length;Se++)F.__webglFramebuffer[me][Se]=r.createFramebuffer()}else F.__webglFramebuffer[me]=r.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer=[];for(let me=0;me<y.mipmaps.length;me++)F.__webglFramebuffer[me]=r.createFramebuffer()}else F.__webglFramebuffer=r.createFramebuffer();if(Te)for(let me=0,Se=ee.length;me<Se;me++){const ot=n.get(ee[me]);ot.__webglTexture===void 0&&(ot.__webglTexture=r.createTexture(),a.memory.textures++)}if(w.samples>0&&Qe(w)===!1){F.__webglMultisampledFramebuffer=r.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let me=0;me<ee.length;me++){const Se=ee[me];F.__webglColorRenderbuffer[me]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,F.__webglColorRenderbuffer[me]);const ot=s.convert(Se.format,Se.colorSpace),se=s.convert(Se.type),Me=M(Se.internalFormat,ot,se,Se.colorSpace,w.isXRRenderTarget===!0),Oe=Z(w);r.renderbufferStorageMultisample(r.RENDERBUFFER,Oe,Me,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.RENDERBUFFER,F.__webglColorRenderbuffer[me])}r.bindRenderbuffer(r.RENDERBUFFER,null),w.depthBuffer&&(F.__webglDepthRenderbuffer=r.createRenderbuffer(),de(F.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(q){t.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture),he(r.TEXTURE_CUBE_MAP,y);for(let me=0;me<6;me++)if(y.mipmaps&&y.mipmaps.length>0)for(let Se=0;Se<y.mipmaps.length;Se++)Ae(F.__webglFramebuffer[me][Se],w,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Se);else Ae(F.__webglFramebuffer[me],w,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);m(y)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let me=0,Se=ee.length;me<Se;me++){const ot=ee[me],se=n.get(ot);t.bindTexture(r.TEXTURE_2D,se.__webglTexture),he(r.TEXTURE_2D,ot),Ae(F.__webglFramebuffer,w,ot,r.COLOR_ATTACHMENT0+me,r.TEXTURE_2D,0),m(ot)&&p(r.TEXTURE_2D)}t.unbindTexture()}else{let me=r.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(me=w.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(me,$.__webglTexture),he(me,y),y.mipmaps&&y.mipmaps.length>0)for(let Se=0;Se<y.mipmaps.length;Se++)Ae(F.__webglFramebuffer[Se],w,y,r.COLOR_ATTACHMENT0,me,Se);else Ae(F.__webglFramebuffer,w,y,r.COLOR_ATTACHMENT0,me,0);m(y)&&p(me),t.unbindTexture()}w.depthBuffer&&Fe(w)}function tt(w){const y=w.textures;for(let F=0,$=y.length;F<$;F++){const ee=y[F];if(m(ee)){const q=v(w),Te=n.get(ee).__webglTexture;t.bindTexture(q,Te),p(q),t.unbindTexture()}}}const At=[],P=[];function We(w){if(w.samples>0){if(Qe(w)===!1){const y=w.textures,F=w.width,$=w.height;let ee=r.COLOR_BUFFER_BIT;const q=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Te=n.get(w),me=y.length>1;if(me)for(let Se=0;Se<y.length;Se++)t.bindFramebuffer(r.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Se,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Te.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Se,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Se=0;Se<y.length;Se++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ee|=r.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ee|=r.STENCIL_BUFFER_BIT)),me){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Te.__webglColorRenderbuffer[Se]);const ot=n.get(y[Se]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ot,0)}r.blitFramebuffer(0,0,F,$,0,0,F,$,ee,r.NEAREST),c===!0&&(At.length=0,P.length=0,At.push(r.COLOR_ATTACHMENT0+Se),w.depthBuffer&&w.resolveDepthBuffer===!1&&(At.push(q),P.push(q),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,P)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,At))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),me)for(let Se=0;Se<y.length;Se++){t.bindFramebuffer(r.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Se,r.RENDERBUFFER,Te.__webglColorRenderbuffer[Se]);const ot=n.get(y[Se]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Te.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Se,r.TEXTURE_2D,ot,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){const y=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[y])}}}function Z(w){return Math.min(i.maxSamples,w.samples)}function Qe(w){const y=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function oe(w){const y=a.render.frame;h.get(w)!==y&&(h.set(w,y),w.update())}function Ne(w,y){const F=w.colorSpace,$=w.format,ee=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||F!==en&&F!==oi&&(rt.getTransfer(F)===xt?($!==pn||ee!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),y}function xe(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=B,this.setTexture2D=j,this.setTexture2DArray=W,this.setTexture3D=J,this.setTextureCube=k,this.rebindTextures=Ke,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=Qe}function _0(r,e){function t(n,i=oi){let s;const a=rt.getTransfer(i);if(n===$n)return r.UNSIGNED_BYTE;if(n===$o)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Qo)return r.UNSIGNED_SHORT_5_5_5_1;if(n===ch)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===ah)return r.BYTE;if(n===oh)return r.SHORT;if(n===qs)return r.UNSIGNED_SHORT;if(n===Jo)return r.INT;if(n===Pi)return r.UNSIGNED_INT;if(n===En)return r.FLOAT;if(n===tr)return r.HALF_FLOAT;if(n===lh)return r.ALPHA;if(n===hh)return r.RGB;if(n===pn)return r.RGBA;if(n===uh)return r.LUMINANCE;if(n===dh)return r.LUMINANCE_ALPHA;if(n===cs)return r.DEPTH_COMPONENT;if(n===gs)return r.DEPTH_STENCIL;if(n===ec)return r.RED;if(n===tc)return r.RED_INTEGER;if(n===fh)return r.RG;if(n===nc)return r.RG_INTEGER;if(n===ic)return r.RGBA_INTEGER;if(n===Vr||n===Wr||n===Xr||n===Yr)if(a===xt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Vr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Vr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===go||n===_o||n===xo||n===vo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===go)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_o)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===So||n===Mo||n===Eo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===So||n===Mo)return a===xt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Eo)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===yo||n===Ao||n===To||n===Ro||n===wo||n===bo||n===Co||n===Lo||n===Io||n===Po||n===Do||n===No||n===Oo||n===Fo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===yo)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ao)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===To)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ro)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wo)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bo)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Co)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lo)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Io)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Po)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Do)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===No)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oo)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fo)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kr||n===Uo||n===Bo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Kr)return a===xt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Uo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ph||n===ko||n===zo||n===Go)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Kr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ko)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Go)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ms?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}const x0={type:"move"};class Za{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(x0)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const v0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class M0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Ft,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new fi({vertexShader:v0,fragmentShader:S0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new re(new Yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class E0 extends Es{constructor(e,t){super();const n=this;let i=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null;const _=new M0,m=t.getContextAttributes();let p=null,v=null;const M=[],x=[],b=new le;let T=null;const R=new qt;R.viewport=new dt;const C=new qt;C.viewport=new dt;const E=[R,C],S=new Df;let I=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ie=M[K];return ie===void 0&&(ie=new Za,M[K]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(K){let ie=M[K];return ie===void 0&&(ie=new Za,M[K]=ie),ie.getGripSpace()},this.getHand=function(K){let ie=M[K];return ie===void 0&&(ie=new Za,M[K]=ie),ie.getHandSpace()};function U(K){const ie=x.indexOf(K.inputSource);if(ie===-1)return;const Ae=M[ie];Ae!==void 0&&(Ae.update(K.inputSource,K.frame,l||a),Ae.dispatchEvent({type:K.type,data:K.inputSource}))}function V(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",j);for(let K=0;K<M.length;K++){const ie=x[K];ie!==null&&(x[K]=null,M[K].disconnect(ie))}I=null,B=null,_.reset(),e.setRenderTarget(p),f=null,d=null,u=null,i=null,v=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",V),i.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(b),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let Ae=null,de=null,we=null;m.depth&&(we=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=m.stencil?gs:cs,de=m.stencil?ms:Pi);const Fe={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:s};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(Fe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Di(d.textureWidth,d.textureHeight,{format:pn,type:$n,depthTexture:new Nh(d.textureWidth,d.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const Ae={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,Ae),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Di(f.framebufferWidth,f.framebufferHeight,{format:pn,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Ve.setContext(i),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(K){for(let ie=0;ie<K.removed.length;ie++){const Ae=K.removed[ie],de=x.indexOf(Ae);de>=0&&(x[de]=null,M[de].disconnect(Ae))}for(let ie=0;ie<K.added.length;ie++){const Ae=K.added[ie];let de=x.indexOf(Ae);if(de===-1){for(let Fe=0;Fe<M.length;Fe++)if(Fe>=x.length){x.push(Ae),de=Fe;break}else if(x[Fe]===null){x[Fe]=Ae,de=Fe;break}if(de===-1)break}const we=M[de];we&&we.connect(Ae)}}const W=new L,J=new L;function k(K,ie,Ae){W.setFromMatrixPosition(ie.matrixWorld),J.setFromMatrixPosition(Ae.matrixWorld);const de=W.distanceTo(J),we=ie.projectionMatrix.elements,Fe=Ae.projectionMatrix.elements,Ke=we[14]/(we[10]-1),yt=we[14]/(we[10]+1),tt=(we[9]+1)/we[5],At=(we[9]-1)/we[5],P=(we[8]-1)/we[0],We=(Fe[8]+1)/Fe[0],Z=Ke*P,Qe=Ke*We,oe=de/(-P+We),Ne=oe*-P;if(ie.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ne),K.translateZ(oe),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),we[10]===-1)K.projectionMatrix.copy(ie.projectionMatrix),K.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const xe=Ke+oe,w=yt+oe,y=Z-Ne,F=Qe+(de-Ne),$=tt*yt/w*xe,ee=At*yt/w*xe;K.projectionMatrix.makePerspective(y,F,$,ee,xe,w),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function H(K,ie){ie===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ie.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let ie=K.near,Ae=K.far;_.texture!==null&&(_.depthNear>0&&(ie=_.depthNear),_.depthFar>0&&(Ae=_.depthFar)),S.near=C.near=R.near=ie,S.far=C.far=R.far=Ae,(I!==S.near||B!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),I=S.near,B=S.far),R.layers.mask=K.layers.mask|2,C.layers.mask=K.layers.mask|4,S.layers.mask=R.layers.mask|C.layers.mask;const de=K.parent,we=S.cameras;H(S,de);for(let Fe=0;Fe<we.length;Fe++)H(we[Fe],de);we.length===2?k(S,R,C):S.projectionMatrix.copy(R.projectionMatrix),te(K,S,de)};function te(K,ie,Ae){Ae===null?K.matrix.copy(ie.matrixWorld):(K.matrix.copy(Ae.matrixWorld),K.matrix.invert(),K.matrix.multiply(ie.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ie.projectionMatrix),K.projectionMatrixInverse.copy(ie.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=_s*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let ae=null;function he(K,ie){if(h=ie.getViewerPose(l||a),g=ie,h!==null){const Ae=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let de=!1;Ae.length!==S.cameras.length&&(S.cameras.length=0,de=!0);for(let Fe=0;Fe<Ae.length;Fe++){const Ke=Ae[Fe];let yt=null;if(f!==null)yt=f.getViewport(Ke);else{const At=u.getViewSubImage(d,Ke);yt=At.viewport,Fe===0&&(e.setRenderTargetTextures(v,At.colorTexture,d.ignoreDepthValues?void 0:At.depthStencilTexture),e.setRenderTarget(v))}let tt=E[Fe];tt===void 0&&(tt=new qt,tt.layers.enable(Fe),tt.viewport=new dt,E[Fe]=tt),tt.matrix.fromArray(Ke.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Ke.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(yt.x,yt.y,yt.width,yt.height),Fe===0&&(S.matrix.copy(tt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),de===!0&&S.cameras.push(tt)}const we=i.enabledFeatures;if(we&&we.includes("depth-sensing")){const Fe=u.getDepthInformation(Ae[0]);Fe&&Fe.isValid&&Fe.texture&&_.init(e,Fe,i.renderState)}}for(let Ae=0;Ae<M.length;Ae++){const de=x[Ae],we=M[Ae];de!==null&&we!==void 0&&we.update(de,ie,l||a)}ae&&ae(K,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}const Ve=new Yh;Ve.setAnimationLoop(he),this.setAnimationLoop=function(K){ae=K},this.dispose=function(){}}}const yi=new In,y0=new He;function A0(r,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Th(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,v,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,v,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Wt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Wt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=e.get(p),M=v.envMap,x=v.envMapRotation;M&&(m.envMap.value=M,yi.copy(x),yi.x*=-1,yi.y*=-1,yi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),m.envMapRotation.value.setFromMatrix4(y0.makeRotationFromEuler(yi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Wt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function T0(r,e,t,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,M){const x=M.program;n.uniformBlockBinding(v,x)}function l(v,M){let x=i[v.id];x===void 0&&(g(v),x=h(v),i[v.id]=x,v.addEventListener("dispose",m));const b=M.program;n.updateUBOMapping(v,b);const T=e.render.frame;s[v.id]!==T&&(d(v),s[v.id]=T)}function h(v){const M=u();v.__bindingPointIndex=M;const x=r.createBuffer(),b=v.__size,T=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,b,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,M,x),x}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const M=i[v.id],x=v.uniforms,b=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,M);for(let T=0,R=x.length;T<R;T++){const C=Array.isArray(x[T])?x[T]:[x[T]];for(let E=0,S=C.length;E<S;E++){const I=C[E];if(f(I,T,E,b)===!0){const B=I.__offset,U=Array.isArray(I.value)?I.value:[I.value];let V=0;for(let j=0;j<U.length;j++){const W=U[j],J=_(W);typeof W=="number"||typeof W=="boolean"?(I.__data[0]=W,r.bufferSubData(r.UNIFORM_BUFFER,B+V,I.__data)):W.isMatrix3?(I.__data[0]=W.elements[0],I.__data[1]=W.elements[1],I.__data[2]=W.elements[2],I.__data[3]=0,I.__data[4]=W.elements[3],I.__data[5]=W.elements[4],I.__data[6]=W.elements[5],I.__data[7]=0,I.__data[8]=W.elements[6],I.__data[9]=W.elements[7],I.__data[10]=W.elements[8],I.__data[11]=0):(W.toArray(I.__data,V),V+=J.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,B,I.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(v,M,x,b){const T=v.value,R=M+"_"+x;if(b[R]===void 0)return typeof T=="number"||typeof T=="boolean"?b[R]=T:b[R]=T.clone(),!0;{const C=b[R];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return b[R]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function g(v){const M=v.uniforms;let x=0;const b=16;for(let R=0,C=M.length;R<C;R++){const E=Array.isArray(M[R])?M[R]:[M[R]];for(let S=0,I=E.length;S<I;S++){const B=E[S],U=Array.isArray(B.value)?B.value:[B.value];for(let V=0,j=U.length;V<j;V++){const W=U[V],J=_(W),k=x%b,H=k%J.boundary,te=k+H;x+=H,te!==0&&b-te<J.storage&&(x+=b-te),B.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=x,x+=J.storage}}}const T=x%b;return T>0&&(x+=b-T),v.__size=x,v.__cache={},this}function _(v){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function m(v){const M=v.target;M.removeEventListener("dispose",m);const x=a.indexOf(M.__bindingPointIndex);a.splice(x,1),r.deleteBuffer(i[M.id]),delete i[M.id],delete s[M.id]}function p(){for(const v in i)r.deleteBuffer(i[v]);a=[],i={},s={}}return{bind:c,update:l,dispose:p}}class R0{constructor(e={}){const{canvas:t=_d(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const v=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=It,this.toneMapping=di,this.toneMappingExposure=1;const x=this;let b=!1,T=0,R=0,C=null,E=-1,S=null;const I=new dt,B=new dt;let U=null;const V=new Le(0);let j=0,W=t.width,J=t.height,k=1,H=null,te=null;const ae=new dt(0,0,W,J),he=new dt(0,0,W,J);let Ve=!1;const K=new oc;let ie=!1,Ae=!1;this.transmissionResolutionScale=1;const de=new He,we=new He,Fe=new L,Ke=new dt,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function At(){return C===null?k:1}let P=n;function We(A,N){return t.getContext(A,N)}try{const A={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${jo}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",ge,!1),P===null){const N="webgl2";if(P=We(N,A),P===null)throw We(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Z,Qe,oe,Ne,xe,w,y,F,$,ee,q,Te,me,Se,ot,se,Me,Oe,Be,Ee,st,qe,St,D;function fe(){Z=new Og(P),Z.init(),qe=new _0(P,Z),Qe=new Cg(P,Z,e,qe),oe=new m0(P,Z),Qe.reverseDepthBuffer&&d&&oe.buffers.depth.setReversed(!0),Ne=new Bg(P),xe=new n0,w=new g0(P,Z,oe,xe,Qe,qe,Ne),y=new Ig(x),F=new Ng(x),$=new Xf(P),St=new wg(P,$),ee=new Fg(P,$,Ne,St),q=new zg(P,ee,$,Ne),Be=new kg(P,Qe,w),se=new Lg(xe),Te=new t0(x,y,F,Z,Qe,St,se),me=new A0(x,xe),Se=new s0,ot=new h0(Z),Oe=new Rg(x,y,F,oe,q,f,c),Me=new f0(x,q,Qe),D=new T0(P,Ne,Qe,oe),Ee=new bg(P,Z,Ne),st=new Ug(P,Z,Ne),Ne.programs=Te.programs,x.capabilities=Qe,x.extensions=Z,x.properties=xe,x.renderLists=Se,x.shadowMap=Me,x.state=oe,x.info=Ne}fe();const X=new E0(x,P);this.xr=X,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const A=Z.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Z.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(A){A!==void 0&&(k=A,this.setSize(W,J,!1))},this.getSize=function(A){return A.set(W,J)},this.setSize=function(A,N,z=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=A,J=N,t.width=Math.floor(A*k),t.height=Math.floor(N*k),z===!0&&(t.style.width=A+"px",t.style.height=N+"px"),this.setViewport(0,0,A,N)},this.getDrawingBufferSize=function(A){return A.set(W*k,J*k).floor()},this.setDrawingBufferSize=function(A,N,z){W=A,J=N,k=z,t.width=Math.floor(A*z),t.height=Math.floor(N*z),this.setViewport(0,0,A,N)},this.getCurrentViewport=function(A){return A.copy(I)},this.getViewport=function(A){return A.copy(ae)},this.setViewport=function(A,N,z,G){A.isVector4?ae.set(A.x,A.y,A.z,A.w):ae.set(A,N,z,G),oe.viewport(I.copy(ae).multiplyScalar(k).round())},this.getScissor=function(A){return A.copy(he)},this.setScissor=function(A,N,z,G){A.isVector4?he.set(A.x,A.y,A.z,A.w):he.set(A,N,z,G),oe.scissor(B.copy(he).multiplyScalar(k).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(A){oe.setScissorTest(Ve=A)},this.setOpaqueSort=function(A){H=A},this.setTransparentSort=function(A){te=A},this.getClearColor=function(A){return A.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor.apply(Oe,arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha.apply(Oe,arguments)},this.clear=function(A=!0,N=!0,z=!0){let G=0;if(A){let O=!1;if(C!==null){const ne=C.texture.format;O=ne===ic||ne===nc||ne===tc}if(O){const ne=C.texture.type,pe=ne===$n||ne===Pi||ne===qs||ne===ms||ne===$o||ne===Qo,ve=Oe.getClearColor(),ye=Oe.getClearAlpha(),ke=ve.r,ze=ve.g,be=ve.b;pe?(g[0]=ke,g[1]=ze,g[2]=be,g[3]=ye,P.clearBufferuiv(P.COLOR,0,g)):(_[0]=ke,_[1]=ze,_[2]=be,_[3]=ye,P.clearBufferiv(P.COLOR,0,_))}else G|=P.COLOR_BUFFER_BIT}N&&(G|=P.DEPTH_BUFFER_BIT),z&&(G|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Oe.dispose(),Se.dispose(),ot.dispose(),xe.dispose(),y.dispose(),F.dispose(),q.dispose(),St.dispose(),D.dispose(),Te.dispose(),X.dispose(),X.removeEventListener("sessionstart",xc),X.removeEventListener("sessionend",vc),mi.stop()};function Q(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const A=Ne.autoReset,N=Me.enabled,z=Me.autoUpdate,G=Me.needsUpdate,O=Me.type;fe(),Ne.autoReset=A,Me.enabled=N,Me.autoUpdate=z,Me.needsUpdate=G,Me.type=O}function ge(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Xe(A){const N=A.target;N.removeEventListener("dispose",Xe),Ct(N)}function Ct(A){Xt(A),xe.remove(A)}function Xt(A){const N=xe.get(A).programs;N!==void 0&&(N.forEach(function(z){Te.releaseProgram(z)}),A.isShaderMaterial&&Te.releaseShaderCache(A))}this.renderBufferDirect=function(A,N,z,G,O,ne){N===null&&(N=yt);const pe=O.isMesh&&O.matrixWorld.determinant()<0,ve=tu(A,N,z,G,O);oe.setMaterial(G,pe);let ye=z.index,ke=1;if(G.wireframe===!0){if(ye=ee.getWireframeAttribute(z),ye===void 0)return;ke=2}const ze=z.drawRange,be=z.attributes.position;let ct=ze.start*ke,ft=(ze.start+ze.count)*ke;ne!==null&&(ct=Math.max(ct,ne.start*ke),ft=Math.min(ft,(ne.start+ne.count)*ke)),ye!==null?(ct=Math.max(ct,0),ft=Math.min(ft,ye.count)):be!=null&&(ct=Math.max(ct,0),ft=Math.min(ft,be.count));const Dt=ft-ct;if(Dt<0||Dt===1/0)return;St.setup(O,G,ve,z,ye);let Lt,ht=Ee;if(ye!==null&&(Lt=$.get(ye),ht=st,ht.setIndex(Lt)),O.isMesh)G.wireframe===!0?(oe.setLineWidth(G.wireframeLinewidth*At()),ht.setMode(P.LINES)):ht.setMode(P.TRIANGLES);else if(O.isLine){let Ie=G.linewidth;Ie===void 0&&(Ie=1),oe.setLineWidth(Ie*At()),O.isLineSegments?ht.setMode(P.LINES):O.isLineLoop?ht.setMode(P.LINE_LOOP):ht.setMode(P.LINE_STRIP)}else O.isPoints?ht.setMode(P.POINTS):O.isSprite&&ht.setMode(P.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ht.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))ht.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Ie=O._multiDrawStarts,Vt=O._multiDrawCounts,pt=O._multiDrawCount,gn=ye?$.get(ye).bytesPerElement:1,Oi=xe.get(G).currentProgram.getUniforms();for(let nn=0;nn<pt;nn++)Oi.setValue(P,"_gl_DrawID",nn),ht.render(Ie[nn]/gn,Vt[nn])}else if(O.isInstancedMesh)ht.renderInstances(ct,Dt,O.count);else if(z.isInstancedBufferGeometry){const Ie=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Vt=Math.min(z.instanceCount,Ie);ht.renderInstances(ct,Dt,Vt)}else ht.render(ct,Dt)};function mt(A,N,z){A.transparent===!0&&A.side===Rt&&A.forceSinglePass===!1?(A.side=Wt,A.needsUpdate=!0,ar(A,N,z),A.side=Jn,A.needsUpdate=!0,ar(A,N,z),A.side=Rt):ar(A,N,z)}this.compile=function(A,N,z=null){z===null&&(z=A),p=ot.get(z),p.init(N),M.push(p),z.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),A!==z&&A.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const G=new Set;return A.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ne=O.material;if(ne)if(Array.isArray(ne))for(let pe=0;pe<ne.length;pe++){const ve=ne[pe];mt(ve,z,O),G.add(ve)}else mt(ne,z,O),G.add(ne)}),M.pop(),p=null,G},this.compileAsync=function(A,N,z=null){const G=this.compile(A,N,z);return new Promise(O=>{function ne(){if(G.forEach(function(pe){xe.get(pe).currentProgram.isReady()&&G.delete(pe)}),G.size===0){O(A);return}setTimeout(ne,10)}Z.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let mn=null;function Fn(A){mn&&mn(A)}function xc(){mi.stop()}function vc(){mi.start()}const mi=new Yh;mi.setAnimationLoop(Fn),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(A){mn=A,X.setAnimationLoop(A),A===null?mi.stop():mi.start()},X.addEventListener("sessionstart",xc),X.addEventListener("sessionend",vc),this.render=function(A,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(N),N=X.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,N,C),p=ot.get(A,M.length),p.init(N),M.push(p),we.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),K.setFromProjectionMatrix(we),Ae=this.localClippingEnabled,ie=se.init(this.clippingPlanes,Ae),m=Se.get(A,v.length),m.init(),v.push(m),X.enabled===!0&&X.isPresenting===!0){const ne=x.xr.getDepthSensingMesh();ne!==null&&la(ne,N,-1/0,x.sortObjects)}la(A,N,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(H,te),tt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,tt&&Oe.addToRenderList(m,A),this.info.render.frame++,ie===!0&&se.beginShadows();const z=p.state.shadowsArray;Me.render(z,A,N),ie===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,O=m.transmissive;if(p.setupLights(),N.isArrayCamera){const ne=N.cameras;if(O.length>0)for(let pe=0,ve=ne.length;pe<ve;pe++){const ye=ne[pe];Mc(G,O,A,ye)}tt&&Oe.render(A);for(let pe=0,ve=ne.length;pe<ve;pe++){const ye=ne[pe];Sc(m,A,ye,ye.viewport)}}else O.length>0&&Mc(G,O,A,N),tt&&Oe.render(A),Sc(m,A,N);C!==null&&R===0&&(w.updateMultisampleRenderTarget(C),w.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(x,A,N),St.resetDefaultState(),E=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],ie===!0&&se.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function la(A,N,z,G){if(A.visible===!1)return;if(A.layers.test(N.layers)){if(A.isGroup)z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(N);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||K.intersectsSprite(A)){G&&Ke.setFromMatrixPosition(A.matrixWorld).applyMatrix4(we);const pe=q.update(A),ve=A.material;ve.visible&&m.push(A,pe,ve,z,Ke.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||K.intersectsObject(A))){const pe=q.update(A),ve=A.material;if(G&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ke.copy(A.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Ke.copy(pe.boundingSphere.center)),Ke.applyMatrix4(A.matrixWorld).applyMatrix4(we)),Array.isArray(ve)){const ye=pe.groups;for(let ke=0,ze=ye.length;ke<ze;ke++){const be=ye[ke],ct=ve[be.materialIndex];ct&&ct.visible&&m.push(A,pe,ct,z,Ke.z,be)}}else ve.visible&&m.push(A,pe,ve,z,Ke.z,null)}}const ne=A.children;for(let pe=0,ve=ne.length;pe<ve;pe++)la(ne[pe],N,z,G)}function Sc(A,N,z,G){const O=A.opaque,ne=A.transmissive,pe=A.transparent;p.setupLightsView(z),ie===!0&&se.setGlobalState(x.clippingPlanes,z),G&&oe.viewport(I.copy(G)),O.length>0&&rr(O,N,z),ne.length>0&&rr(ne,N,z),pe.length>0&&rr(pe,N,z),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Mc(A,N,z,G){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new Di(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?tr:$n,minFilter:qn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));const ne=p.state.transmissionRenderTarget[G.id],pe=G.viewport||I;ne.setSize(pe.z*x.transmissionResolutionScale,pe.w*x.transmissionResolutionScale);const ve=x.getRenderTarget();x.setRenderTarget(ne),x.getClearColor(V),j=x.getClearAlpha(),j<1&&x.setClearColor(16777215,.5),x.clear(),tt&&Oe.render(z);const ye=x.toneMapping;x.toneMapping=di;const ke=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),ie===!0&&se.setGlobalState(x.clippingPlanes,G),rr(A,z,G),w.updateMultisampleRenderTarget(ne),w.updateRenderTargetMipmap(ne),Z.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let be=0,ct=N.length;be<ct;be++){const ft=N[be],Dt=ft.object,Lt=ft.geometry,ht=ft.material,Ie=ft.group;if(ht.side===Rt&&Dt.layers.test(G.layers)){const Vt=ht.side;ht.side=Wt,ht.needsUpdate=!0,Ec(Dt,z,G,Lt,ht,Ie),ht.side=Vt,ht.needsUpdate=!0,ze=!0}}ze===!0&&(w.updateMultisampleRenderTarget(ne),w.updateRenderTargetMipmap(ne))}x.setRenderTarget(ve),x.setClearColor(V,j),ke!==void 0&&(G.viewport=ke),x.toneMapping=ye}function rr(A,N,z){const G=N.isScene===!0?N.overrideMaterial:null;for(let O=0,ne=A.length;O<ne;O++){const pe=A[O],ve=pe.object,ye=pe.geometry,ke=G===null?pe.material:G,ze=pe.group;ve.layers.test(z.layers)&&Ec(ve,N,z,ye,ke,ze)}}function Ec(A,N,z,G,O,ne){A.onBeforeRender(x,N,z,G,O,ne),A.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),O.onBeforeRender(x,N,z,G,A,ne),O.transparent===!0&&O.side===Rt&&O.forceSinglePass===!1?(O.side=Wt,O.needsUpdate=!0,x.renderBufferDirect(z,N,G,O,A,ne),O.side=Jn,O.needsUpdate=!0,x.renderBufferDirect(z,N,G,O,A,ne),O.side=Rt):x.renderBufferDirect(z,N,G,O,A,ne),A.onAfterRender(x,N,z,G,O,ne)}function ar(A,N,z){N.isScene!==!0&&(N=yt);const G=xe.get(A),O=p.state.lights,ne=p.state.shadowsArray,pe=O.state.version,ve=Te.getParameters(A,O.state,ne,N,z),ye=Te.getProgramCacheKey(ve);let ke=G.programs;G.environment=A.isMeshStandardMaterial?N.environment:null,G.fog=N.fog,G.envMap=(A.isMeshStandardMaterial?F:y).get(A.envMap||G.environment),G.envMapRotation=G.environment!==null&&A.envMap===null?N.environmentRotation:A.envMapRotation,ke===void 0&&(A.addEventListener("dispose",Xe),ke=new Map,G.programs=ke);let ze=ke.get(ye);if(ze!==void 0){if(G.currentProgram===ze&&G.lightsStateVersion===pe)return Ac(A,ve),ze}else ve.uniforms=Te.getUniforms(A),A.onBeforeCompile(ve,x),ze=Te.acquireProgram(ve,ye),ke.set(ye,ze),G.uniforms=ve.uniforms;const be=G.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(be.clippingPlanes=se.uniform),Ac(A,ve),G.needsLights=iu(A),G.lightsStateVersion=pe,G.needsLights&&(be.ambientLightColor.value=O.state.ambient,be.lightProbe.value=O.state.probe,be.directionalLights.value=O.state.directional,be.directionalLightShadows.value=O.state.directionalShadow,be.spotLights.value=O.state.spot,be.spotLightShadows.value=O.state.spotShadow,be.rectAreaLights.value=O.state.rectArea,be.ltc_1.value=O.state.rectAreaLTC1,be.ltc_2.value=O.state.rectAreaLTC2,be.pointLights.value=O.state.point,be.pointLightShadows.value=O.state.pointShadow,be.hemisphereLights.value=O.state.hemi,be.directionalShadowMap.value=O.state.directionalShadowMap,be.directionalShadowMatrix.value=O.state.directionalShadowMatrix,be.spotShadowMap.value=O.state.spotShadowMap,be.spotLightMatrix.value=O.state.spotLightMatrix,be.spotLightMap.value=O.state.spotLightMap,be.pointShadowMap.value=O.state.pointShadowMap,be.pointShadowMatrix.value=O.state.pointShadowMatrix),G.currentProgram=ze,G.uniformsList=null,ze}function yc(A){if(A.uniformsList===null){const N=A.currentProgram.getUniforms();A.uniformsList=qr.seqWithValue(N.seq,A.uniforms)}return A.uniformsList}function Ac(A,N){const z=xe.get(A);z.outputColorSpace=N.outputColorSpace,z.batching=N.batching,z.batchingColor=N.batchingColor,z.instancing=N.instancing,z.instancingColor=N.instancingColor,z.instancingMorph=N.instancingMorph,z.skinning=N.skinning,z.morphTargets=N.morphTargets,z.morphNormals=N.morphNormals,z.morphColors=N.morphColors,z.morphTargetsCount=N.morphTargetsCount,z.numClippingPlanes=N.numClippingPlanes,z.numIntersection=N.numClipIntersection,z.vertexAlphas=N.vertexAlphas,z.vertexTangents=N.vertexTangents,z.toneMapping=N.toneMapping}function tu(A,N,z,G,O){N.isScene!==!0&&(N=yt),w.resetTextureUnits();const ne=N.fog,pe=G.isMeshStandardMaterial?N.environment:null,ve=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:en,ye=(G.isMeshStandardMaterial?F:y).get(G.envMap||pe),ke=G.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,ze=!!z.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),be=!!z.morphAttributes.position,ct=!!z.morphAttributes.normal,ft=!!z.morphAttributes.color;let Dt=di;G.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Dt=x.toneMapping);const Lt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ht=Lt!==void 0?Lt.length:0,Ie=xe.get(G),Vt=p.state.lights;if(ie===!0&&(Ae===!0||A!==S)){const jt=A===S&&G.id===E;se.setState(G,A,jt)}let pt=!1;G.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==Vt.state.version||Ie.outputColorSpace!==ve||O.isBatchedMesh&&Ie.batching===!1||!O.isBatchedMesh&&Ie.batching===!0||O.isBatchedMesh&&Ie.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ie.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ie.instancing===!1||!O.isInstancedMesh&&Ie.instancing===!0||O.isSkinnedMesh&&Ie.skinning===!1||!O.isSkinnedMesh&&Ie.skinning===!0||O.isInstancedMesh&&Ie.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ie.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ie.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ie.instancingMorph===!1&&O.morphTexture!==null||Ie.envMap!==ye||G.fog===!0&&Ie.fog!==ne||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==se.numPlanes||Ie.numIntersection!==se.numIntersection)||Ie.vertexAlphas!==ke||Ie.vertexTangents!==ze||Ie.morphTargets!==be||Ie.morphNormals!==ct||Ie.morphColors!==ft||Ie.toneMapping!==Dt||Ie.morphTargetsCount!==ht)&&(pt=!0):(pt=!0,Ie.__version=G.version);let gn=Ie.currentProgram;pt===!0&&(gn=ar(G,N,O));let Oi=!1,nn=!1,ws=!1;const Tt=gn.getUniforms(),cn=Ie.uniforms;if(oe.useProgram(gn.program)&&(Oi=!0,nn=!0,ws=!0),G.id!==E&&(E=G.id,nn=!0),Oi||S!==A){oe.buffers.depth.getReversed()?(de.copy(A.projectionMatrix),vd(de),Sd(de),Tt.setValue(P,"projectionMatrix",de)):Tt.setValue(P,"projectionMatrix",A.projectionMatrix),Tt.setValue(P,"viewMatrix",A.matrixWorldInverse);const tn=Tt.map.cameraPosition;tn!==void 0&&tn.setValue(P,Fe.setFromMatrixPosition(A.matrixWorld)),Qe.logarithmicDepthBuffer&&Tt.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Tt.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,nn=!0,ws=!0)}if(O.isSkinnedMesh){Tt.setOptional(P,O,"bindMatrix"),Tt.setOptional(P,O,"bindMatrixInverse");const jt=O.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),Tt.setValue(P,"boneTexture",jt.boneTexture,w))}O.isBatchedMesh&&(Tt.setOptional(P,O,"batchingTexture"),Tt.setValue(P,"batchingTexture",O._matricesTexture,w),Tt.setOptional(P,O,"batchingIdTexture"),Tt.setValue(P,"batchingIdTexture",O._indirectTexture,w),Tt.setOptional(P,O,"batchingColorTexture"),O._colorsTexture!==null&&Tt.setValue(P,"batchingColorTexture",O._colorsTexture,w));const ln=z.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&Be.update(O,z,gn),(nn||Ie.receiveShadow!==O.receiveShadow)&&(Ie.receiveShadow=O.receiveShadow,Tt.setValue(P,"receiveShadow",O.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(cn.envMap.value=ye,cn.flipEnvMap.value=ye.isCubeTexture&&ye.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&N.environment!==null&&(cn.envMapIntensity.value=N.environmentIntensity),nn&&(Tt.setValue(P,"toneMappingExposure",x.toneMappingExposure),Ie.needsLights&&nu(cn,ws),ne&&G.fog===!0&&me.refreshFogUniforms(cn,ne),me.refreshMaterialUniforms(cn,G,k,J,p.state.transmissionRenderTarget[A.id]),qr.upload(P,yc(Ie),cn,w)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(qr.upload(P,yc(Ie),cn,w),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Tt.setValue(P,"center",O.center),Tt.setValue(P,"modelViewMatrix",O.modelViewMatrix),Tt.setValue(P,"normalMatrix",O.normalMatrix),Tt.setValue(P,"modelMatrix",O.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const jt=G.uniformsGroups;for(let tn=0,ha=jt.length;tn<ha;tn++){const gi=jt[tn];D.update(gi,gn),D.bind(gi,gn)}}return gn}function nu(A,N){A.ambientLightColor.needsUpdate=N,A.lightProbe.needsUpdate=N,A.directionalLights.needsUpdate=N,A.directionalLightShadows.needsUpdate=N,A.pointLights.needsUpdate=N,A.pointLightShadows.needsUpdate=N,A.spotLights.needsUpdate=N,A.spotLightShadows.needsUpdate=N,A.rectAreaLights.needsUpdate=N,A.hemisphereLights.needsUpdate=N}function iu(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,N,z){xe.get(A.texture).__webglTexture=N,xe.get(A.depthTexture).__webglTexture=z;const G=xe.get(A);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=z===void 0,G.__autoAllocateDepthBuffer||Z.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,N){const z=xe.get(A);z.__webglFramebuffer=N,z.__useDefaultFramebuffer=N===void 0};const su=P.createFramebuffer();this.setRenderTarget=function(A,N=0,z=0){C=A,T=N,R=z;let G=!0,O=null,ne=!1,pe=!1;if(A){const ye=xe.get(A);if(ye.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(P.FRAMEBUFFER,null),G=!1;else if(ye.__webglFramebuffer===void 0)w.setupRenderTarget(A);else if(ye.__hasExternalTextures)w.rebindTextures(A,xe.get(A.texture).__webglTexture,xe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const be=A.depthTexture;if(ye.__boundDepthTexture!==be){if(be!==null&&xe.has(be)&&(A.width!==be.image.width||A.height!==be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(A)}}const ke=A.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(pe=!0);const ze=xe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ze[N])?O=ze[N][z]:O=ze[N],ne=!0):A.samples>0&&w.useMultisampledRTT(A)===!1?O=xe.get(A).__webglMultisampledFramebuffer:Array.isArray(ze)?O=ze[z]:O=ze,I.copy(A.viewport),B.copy(A.scissor),U=A.scissorTest}else I.copy(ae).multiplyScalar(k).floor(),B.copy(he).multiplyScalar(k).floor(),U=Ve;if(z!==0&&(O=su),oe.bindFramebuffer(P.FRAMEBUFFER,O)&&G&&oe.drawBuffers(A,O),oe.viewport(I),oe.scissor(B),oe.setScissorTest(U),ne){const ye=xe.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,ye.__webglTexture,z)}else if(pe){const ye=xe.get(A.texture),ke=N;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,ye.__webglTexture,z,ke)}else if(A!==null&&z!==0){const ye=xe.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ye.__webglTexture,z)}E=-1},this.readRenderTargetPixels=function(A,N,z,G,O,ne,pe){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=xe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&pe!==void 0&&(ve=ve[pe]),ve){oe.bindFramebuffer(P.FRAMEBUFFER,ve);try{const ye=A.texture,ke=ye.format,ze=ye.type;if(!Qe.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qe.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=A.width-G&&z>=0&&z<=A.height-O&&P.readPixels(N,z,G,O,qe.convert(ke),qe.convert(ze),ne)}finally{const ye=C!==null?xe.get(C).__webglFramebuffer:null;oe.bindFramebuffer(P.FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(A,N,z,G,O,ne,pe){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=xe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&pe!==void 0&&(ve=ve[pe]),ve){const ye=A.texture,ke=ye.format,ze=ye.type;if(!Qe.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qe.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=A.width-G&&z>=0&&z<=A.height-O){oe.bindFramebuffer(P.FRAMEBUFFER,ve);const be=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,be),P.bufferData(P.PIXEL_PACK_BUFFER,ne.byteLength,P.STREAM_READ),P.readPixels(N,z,G,O,qe.convert(ke),qe.convert(ze),0);const ct=C!==null?xe.get(C).__webglFramebuffer:null;oe.bindFramebuffer(P.FRAMEBUFFER,ct);const ft=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await xd(P,ft,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,be),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ne),P.deleteBuffer(be),P.deleteSync(ft),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,N=null,z=0){A.isTexture!==!0&&(ns("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,A=arguments[1]);const G=Math.pow(2,-z),O=Math.floor(A.image.width*G),ne=Math.floor(A.image.height*G),pe=N!==null?N.x:0,ve=N!==null?N.y:0;w.setTexture2D(A,0),P.copyTexSubImage2D(P.TEXTURE_2D,z,0,0,pe,ve,O,ne),oe.unbindTexture()};const ru=P.createFramebuffer(),au=P.createFramebuffer();this.copyTextureToTexture=function(A,N,z=null,G=null,O=0,ne=null){A.isTexture!==!0&&(ns("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,A=arguments[1],N=arguments[2],ne=arguments[3]||0,z=null),ne===null&&(O!==0?(ns("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ne=O,O=0):ne=0);let pe,ve,ye,ke,ze,be,ct,ft,Dt;const Lt=A.isCompressedTexture?A.mipmaps[ne]:A.image;if(z!==null)pe=z.max.x-z.min.x,ve=z.max.y-z.min.y,ye=z.isBox3?z.max.z-z.min.z:1,ke=z.min.x,ze=z.min.y,be=z.isBox3?z.min.z:0;else{const ln=Math.pow(2,-O);pe=Math.floor(Lt.width*ln),ve=Math.floor(Lt.height*ln),A.isDataArrayTexture?ye=Lt.depth:A.isData3DTexture?ye=Math.floor(Lt.depth*ln):ye=1,ke=0,ze=0,be=0}G!==null?(ct=G.x,ft=G.y,Dt=G.z):(ct=0,ft=0,Dt=0);const ht=qe.convert(N.format),Ie=qe.convert(N.type);let Vt;N.isData3DTexture?(w.setTexture3D(N,0),Vt=P.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(w.setTexture2DArray(N,0),Vt=P.TEXTURE_2D_ARRAY):(w.setTexture2D(N,0),Vt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,N.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,N.unpackAlignment);const pt=P.getParameter(P.UNPACK_ROW_LENGTH),gn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Oi=P.getParameter(P.UNPACK_SKIP_PIXELS),nn=P.getParameter(P.UNPACK_SKIP_ROWS),ws=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Lt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Lt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ke),P.pixelStorei(P.UNPACK_SKIP_ROWS,ze),P.pixelStorei(P.UNPACK_SKIP_IMAGES,be);const Tt=A.isDataArrayTexture||A.isData3DTexture,cn=N.isDataArrayTexture||N.isData3DTexture;if(A.isDepthTexture){const ln=xe.get(A),jt=xe.get(N),tn=xe.get(ln.__renderTarget),ha=xe.get(jt.__renderTarget);oe.bindFramebuffer(P.READ_FRAMEBUFFER,tn.__webglFramebuffer),oe.bindFramebuffer(P.DRAW_FRAMEBUFFER,ha.__webglFramebuffer);for(let gi=0;gi<ye;gi++)Tt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,xe.get(A).__webglTexture,O,be+gi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,xe.get(N).__webglTexture,ne,Dt+gi)),P.blitFramebuffer(ke,ze,pe,ve,ct,ft,pe,ve,P.DEPTH_BUFFER_BIT,P.NEAREST);oe.bindFramebuffer(P.READ_FRAMEBUFFER,null),oe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(O!==0||A.isRenderTargetTexture||xe.has(A)){const ln=xe.get(A),jt=xe.get(N);oe.bindFramebuffer(P.READ_FRAMEBUFFER,ru),oe.bindFramebuffer(P.DRAW_FRAMEBUFFER,au);for(let tn=0;tn<ye;tn++)Tt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ln.__webglTexture,O,be+tn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ln.__webglTexture,O),cn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,jt.__webglTexture,ne,Dt+tn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,jt.__webglTexture,ne),O!==0?P.blitFramebuffer(ke,ze,pe,ve,ct,ft,pe,ve,P.COLOR_BUFFER_BIT,P.NEAREST):cn?P.copyTexSubImage3D(Vt,ne,ct,ft,Dt+tn,ke,ze,pe,ve):P.copyTexSubImage2D(Vt,ne,ct,ft,ke,ze,pe,ve);oe.bindFramebuffer(P.READ_FRAMEBUFFER,null),oe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else cn?A.isDataTexture||A.isData3DTexture?P.texSubImage3D(Vt,ne,ct,ft,Dt,pe,ve,ye,ht,Ie,Lt.data):N.isCompressedArrayTexture?P.compressedTexSubImage3D(Vt,ne,ct,ft,Dt,pe,ve,ye,ht,Lt.data):P.texSubImage3D(Vt,ne,ct,ft,Dt,pe,ve,ye,ht,Ie,Lt):A.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ne,ct,ft,pe,ve,ht,Ie,Lt.data):A.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ne,ct,ft,Lt.width,Lt.height,ht,Lt.data):P.texSubImage2D(P.TEXTURE_2D,ne,ct,ft,pe,ve,ht,Ie,Lt);P.pixelStorei(P.UNPACK_ROW_LENGTH,pt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,gn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Oi),P.pixelStorei(P.UNPACK_SKIP_ROWS,nn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ws),ne===0&&N.generateMipmaps&&P.generateMipmap(Vt),oe.unbindTexture()},this.copyTextureToTexture3D=function(A,N,z=null,G=null,O=0){return A.isTexture!==!0&&(ns("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,G=arguments[1]||null,A=arguments[2],N=arguments[3],O=arguments[4]||0),ns('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,N,z,G,O)},this.initRenderTarget=function(A){xe.get(A).__webglFramebuffer===void 0&&w.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?w.setTextureCube(A,0):A.isData3DTexture?w.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?w.setTexture2DArray(A,0):w.setTexture2D(A,0),oe.unbindTexture()},this.resetState=function(){T=0,R=0,C=null,oe.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}}function zt(r,e){const t=r.getObjectByName(e);return t?{node:t,basePos:t.position.clone(),baseRot:t.rotation.clone(),baseScale:t.scale.clone()}:null}function Jh(r){return{pelvis:zt(r,"pelvis"),skirtFL:zt(r,"skirt_fl"),skirtFR:zt(r,"skirt_fr"),torso:zt(r,"torso"),head:zt(r,"head"),armL:zt(r,"arm_l"),forearmL:zt(r,"forearm_l"),armR:zt(r,"arm_r"),forearmR:zt(r,"forearm_r"),gunMount:zt(r,"gun_mount"),backpack:zt(r,"backpack"),wingL:zt(r,"wing_l"),wingR:zt(r,"wing_r"),thrusterGlow:zt(r,"thruster_glow"),legL:zt(r,"leg_l"),kneeL:zt(r,"knee_l"),legR:zt(r,"leg_r"),kneeR:zt(r,"knee_r")}}function nt(r,e,t,n){const i=1-Math.exp(-t*n);return r+(e-r)*i}function w0(r){let e=r;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e}class $h{update(e,t,n,i,s,a,o=0){const c=Ge(a,.001,.05),l=Ot[n.loadout.body];let h=0,u=0,d=0,f=0,g=0,_=0,m=0,p=0,v=0,M=0,x=0,b=0,T=0,R=ce.IDLE_ARM_L_PITCH,C=0,E=-.18,S=ce.IDLE_ARM_R_PITCH,I=0,B=0,U=-.12,V=0,j=0,W=.08,J=0,k=0,H=.08,te=0,ae=0,he=0,Ve=ce.DASH_THRUSTER_IDLE_SCALE;const K=Math.sin(n.facingYaw),ie=Math.cos(n.facingYaw),Ae=ie,de=-K,we=Math.max(l.moveSpeed,1),Fe=Ge((n.vel.x*K+n.vel.z*ie)/we,-1.5,1.5),Ke=Ge((n.vel.x*Ae+n.vel.z*de)/we,-1.5,1.5),yt=it(n.vel.x,n.vel.z),tt=Ge(yt/we,0,1.25),At=i.x-n.pos.x,P=i.z-n.pos.z;if(it(At,P)>.01){const Z=Math.atan2(At,P);b=Ge(w0(Z-n.facingYaw),-ce.HEAD_TRACK_MAX_RAD,ce.HEAD_TRACK_MAX_RAD)}if(n.lifeState==="knockdown")h=ce.KNOCKDOWN_HOLD_Y,u=-n.knockdownSpin,f=n.knockdownSpin*.42,R=-.78,C=ce.KNOCKDOWN_LIMB_SPREAD_RAD,E=-.35,S=-.78,I=-.78,U=-.35,V=-.4,j=.28,W=.72,J=.45,k=-.28,H=.45,b=0;else if(n.lifeState==="down")h=ce.DOWN_HOLD_Y,u=-Math.PI*.5,f=0,R=.2,C=.35,S=.2,I=-.35,V=.1,J=.1,W=.15,H=.15,b=0;else{let Z=1;if(n.lifeState==="rebirth"){const oe=$e.REBIRTH_INVULN_FRAMES-n.stateTimer;if(oe<ce.REBIRTH_GETUP_FRAMES){const Ne=Ge(oe/ce.REBIRTH_GETUP_FRAMES,0,1);Z=Ne*Ne*(3-2*Ne)}}if(n.dashPhase==="active"||n.dashPhase==="startup"){const oe=n.dashDirX*K+n.dashDirZ*ie,Ne=n.dashDirX*Ae+n.dashDirZ*de,xe=n.dashPhase==="active"?1:.45;if(_=oe*ce.DASH_LEAN_X_RAD*xe,p=-Ne*ce.DASH_LEAN_Z_RAD*xe,v=.18*xe,V=ce.DASH_LEG_TRAIL_RAD*xe,J=ce.DASH_LEG_TRAIL_RAD*.74*xe,W=ce.DASH_KNEE_TRAIL_RAD*xe,H=ce.DASH_KNEE_TRAIL_RAD*1.25*xe,R=ce.DASH_ARM_L_SWEEP_RAD*xe,E=-.45*xe,he=ce.DASH_WING_OPEN_RAD*xe,n.dashPhase==="active"){const w=.5+.5*Math.sin(s*ce.DASH_THRUSTER_PULSE_SPEED);Ve=ce.DASH_THRUSTER_MIN_SCALE+w*(ce.DASH_THRUSTER_MAX_SCALE-ce.DASH_THRUSTER_MIN_SCALE)}else Ve=ce.DASH_THRUSTER_MIN_SCALE}else if(!n.grounded)n.vel.y>.5?(V=ce.JUMP_LEG_L_TUCK_RAD,J=ce.JUMP_LEG_R_TUCK_RAD,W=ce.JUMP_KNEE_L_BEND_RAD,H=ce.JUMP_KNEE_R_BEND_RAD,R=ce.JUMP_ARM_L_BACK_RAD,E=-.5,v=ce.JUMP_TORSO_PITCH_RAD,he=.22,Ve=1.3):(V=ce.FALL_LEG_EXTEND_RAD,J=-.24*.55,W=ce.FALL_KNEE_BEND_RAD,H=ce.FALL_KNEE_BEND_RAD*1.5,R=ce.FALL_ARM_L_RAISE_RAD,E=-.3,v=.1,he=.12,Ve=.95),p=-Ge(Ke,-1,1)*ce.STRAFE_PELVIS_ROLL_RAD;else{const oe=Math.sin(s*ce.IDLE_BREATH_SPEED);if(g+=oe*ce.IDLE_BREATH_AMP,v+=oe*.025,R+=oe*.04,E+=oe*.03,tt>.06){const Ne=Math.sin(n.moveCycle),xe=Math.cos(n.moveCycle),w=Math.abs(Ne),y=Fe>=-.15?1:-1,F=Ge(tt,0,1.18);g+=w*ce.RUN_BOB_AMP*F,m=-Ne*.1*F*y,V=Ne*ce.RUN_LEG_SWING_RAD*F*y,J=-Ne*ce.RUN_LEG_SWING_RAD*F*y;const $=Math.max(0,-xe*y)*ce.RUN_KNEE_BEND_RAD*F,ee=Math.max(0,xe*y)*ce.RUN_KNEE_BEND_RAD*F;W=.12+$,H=.12+ee,R=ce.IDLE_ARM_L_PITCH-Ne*ce.RUN_ARM_L_SWING_RAD*F*y,E=ce.RUN_ELBOW_L_BEND_RAD*(.55+.45*Math.max(0,-Ne*y))*F,M+=Ne*ce.RUN_TORSO_TWIST_RAD*F,v+=Ge(Fe,-1,1)*.18,x+=Ne*ce.RUN_TORSO_ROLL_RAD*F;const q=Ge(Ke,-1,1);p=-q*ce.STRAFE_PELVIS_ROLL_RAD,x-=q*ce.STRAFE_TORSO_ROLL_RAD;const Te=Math.abs(q)*ce.STRAFE_LEG_SPREAD_RAD;j=Te,k=-Te}if(n.landingLagFrames>0){const Ne=Ge(n.landingLagFrames/4,0,1);g-=ce.LAND_SQUASH_Y*Ne,v+=ce.LAND_TORSO_PITCH_RAD*Ne,V+=ce.LAND_LEG_BEND_RAD*Ne,J+=ce.LAND_LEG_BEND_RAD*Ne,W+=ce.LAND_KNEE_BEND_RAD*Ne,H+=ce.LAND_KNEE_BEND_RAD*Ne}}if(n.actionKind==="gun"||n.gunBurstRemaining>0||n.recoilAmount>.04){const oe=n.actionKind==="gun"||n.gunBurstRemaining>0?1:n.recoilAmount;S+=ce.GUN_AIM_ARM_R_PITCH_RAD*oe,U+=ce.GUN_AIM_ELBOW_R_PITCH_RAD*oe,M+=ce.GUN_AIM_TORSO_TWIST_RAD*oe,v-=.06*oe,R=R*(1-oe*.5)+ce.GUN_AIM_GUARD_ARM_L_RAD*oe*.5,E-=.25*oe,b*=.4,T=-.05*oe}if(n.recoilAmount>.01&&(S+=ce.GUN_RECOIL_ARM_PITCH_RAD*n.recoilAmount,U+=ce.GUN_RECOIL_ELBOW_R_PITCH_RAD*n.recoilAmount,B-=ce.GUN_RECOIL_ARM_Z*n.recoilAmount,M+=ce.GUN_RECOIL_TORSO_TWIST_RAD*n.recoilAmount,v-=.08*n.recoilAmount,g-=.025*n.recoilAmount),(n.actionKind==="bomb"||n.actionKind==="pod")&&(n.actionStartup>0||n.actionRecovery>3)&&(R=ce.THROW_ARM_L_PITCH_RAD,C=.28,E=ce.THROW_ELBOW_L_PITCH_RAD,v+=ce.THROW_TORSO_PITCH_RAD,M+=ce.THROW_TORSO_TWIST_RAD),te=Math.min(0,V)*.65,ae=Math.min(0,J)*.65,o>.001&&(S+=ce.SHOWCASE_POSE_ARM_RAD*o,U-=.28*o,he+=ce.SHOWCASE_POSE_WING_RAD*o,Ve+=1*o,g+=.04*o),Z<1){const oe=1-Z;h=ce.DOWN_HOLD_Y*oe,u=-Math.PI*.5*oe,v=v*Z+.35*oe,V=V*Z-.35*oe,J=J*Z+.15*oe,W=W*Z+.65*oe}}const We=n.lifeState==="knockdown"?ce.DAMP_FAST_RATE:ce.DAMP_RATE;if(t.position.y=nt(t.position.y,h,We,c),t.rotation.x=nt(t.rotation.x,u,We,c),t.rotation.y=nt(t.rotation.y,d,We,c),t.rotation.z=nt(t.rotation.z,f,We,c),e.pelvis){const Z=e.pelvis.node;Z.position.y=nt(Z.position.y,e.pelvis.basePos.y+g,We,c),Z.rotation.x=nt(Z.rotation.x,e.pelvis.baseRot.x+_,We,c),Z.rotation.y=nt(Z.rotation.y,e.pelvis.baseRot.y+m,We,c),Z.rotation.z=nt(Z.rotation.z,e.pelvis.baseRot.z+p,We,c)}if(e.skirtFL&&(e.skirtFL.node.rotation.x=nt(e.skirtFL.node.rotation.x,e.skirtFL.baseRot.x+te,We,c)),e.skirtFR&&(e.skirtFR.node.rotation.x=nt(e.skirtFR.node.rotation.x,e.skirtFR.baseRot.x+ae,We,c)),e.torso){const Z=e.torso.node;Z.rotation.x=nt(Z.rotation.x,e.torso.baseRot.x+v,We,c),Z.rotation.y=nt(Z.rotation.y,e.torso.baseRot.y+M,We,c),Z.rotation.z=nt(Z.rotation.z,e.torso.baseRot.z+x,We,c)}if(e.head){const Z=e.head.node;Z.rotation.x=nt(Z.rotation.x,e.head.baseRot.x+T,We,c),Z.rotation.y=nt(Z.rotation.y,e.head.baseRot.y+b,We,c)}if(e.armL){const Z=e.armL.node;Z.rotation.x=nt(Z.rotation.x,e.armL.baseRot.x+R,We,c),Z.rotation.z=nt(Z.rotation.z,e.armL.baseRot.z+C,We,c)}if(e.forearmL){const Z=e.forearmL.node;Z.rotation.x=nt(Z.rotation.x,e.forearmL.baseRot.x+E,We,c)}if(e.armR){const Z=e.armR.node;Z.rotation.x=nt(Z.rotation.x,e.armR.baseRot.x+S,ce.DAMP_FAST_RATE,c),Z.rotation.z=nt(Z.rotation.z,e.armR.baseRot.z+I,We,c),Z.position.z=nt(Z.position.z,e.armR.basePos.z+B,ce.DAMP_FAST_RATE,c)}if(e.forearmR){const Z=e.forearmR.node;Z.rotation.x=nt(Z.rotation.x,e.forearmR.baseRot.x+U,ce.DAMP_FAST_RATE,c)}if(e.legL){const Z=e.legL.node;Z.rotation.x=nt(Z.rotation.x,e.legL.baseRot.x+V,We,c),Z.rotation.z=nt(Z.rotation.z,e.legL.baseRot.z+j,We,c)}if(e.kneeL){const Z=e.kneeL.node;Z.rotation.x=nt(Z.rotation.x,e.kneeL.baseRot.x+W,We,c)}if(e.legR){const Z=e.legR.node;Z.rotation.x=nt(Z.rotation.x,e.legR.baseRot.x+J,We,c),Z.rotation.z=nt(Z.rotation.z,e.legR.baseRot.z+k,We,c)}if(e.kneeR){const Z=e.kneeR.node;Z.rotation.x=nt(Z.rotation.x,e.kneeR.baseRot.x+H,We,c)}if(e.wingL){const Z=e.wingL.node;Z.rotation.y=nt(Z.rotation.y,e.wingL.baseRot.y-he,We,c),Z.rotation.z=nt(Z.rotation.z,e.wingL.baseRot.z+he*.6,We,c)}if(e.wingR){const Z=e.wingR.node;Z.rotation.y=nt(Z.rotation.y,e.wingR.baseRot.y+he,We,c),Z.rotation.z=nt(Z.rotation.z,e.wingR.baseRot.z-he*.6,We,c)}if(e.thrusterGlow){const Z=e.thrusterGlow.node,Qe=nt(Z.scale.x,e.thrusterGlow.baseScale.x*Ve,ce.DAMP_FAST_RATE,c),oe=nt(Z.scale.y,e.thrusterGlow.baseScale.y*Ve,ce.DAMP_FAST_RATE,c),Ne=nt(Z.scale.z,e.thrusterGlow.baseScale.z*(Ve*1.3),ce.DAMP_FAST_RATE,c);Z.scale.set(Qe,oe,Ne)}}}class b0{constructor(e,t,n,i,s){if(this.canvas=e,this.assets=t,this.models=n,this.scene=new rc,this.scene.background=new Le(Re.BG_COLOR),this.scene.fog=new $s(Re.FOG_COLOR,Re.FOG_NEAR,Re.FOG_FAR),s&&(this.scene.environment=s),i){const m=new re(new ci(22,24,16),new Pe({map:i,side:Wt,color:3889274,fog:!1}));this.scene.add(m)}this.camera=new qt(Re.CAMERA_FOV,window.innerWidth/window.innerHeight,.1,60),this.scene.add(new Xh(14412542,.42)),this.scene.add(new Vh(9684477,988970,.48));const a=new Ii(Re.KEY_LIGHT_COLOR,Re.KEY_LIGHT_INTENSITY);a.position.set(Re.KEY_LIGHT_POS[0],Re.KEY_LIGHT_POS[1],Re.KEY_LIGHT_POS[2]),this.scene.add(a);const o=new Ii(Re.FILL_LIGHT_COLOR,Re.FILL_LIGHT_INTENSITY);o.position.set(Re.FILL_LIGHT_POS[0],Re.FILL_LIGHT_POS[1],Re.FILL_LIGHT_POS[2]),this.scene.add(o);const c=new Ii(Re.RIM_LIGHT_COLOR,Re.RIM_LIGHT_INTENSITY);c.position.set(Re.RIM_LIGHT_POS[0],Re.RIM_LIGHT_POS[1],Re.RIM_LIGHT_POS[2]),this.scene.add(c),this.underLight=new Wh(Re.UNDER_LIGHT_COLOR,Re.UNDER_LIGHT_INTENSITY,Re.UNDER_LIGHT_DISTANCE),this.underLight.position.set(0,.45,.6),this.scene.add(this.underLight);const l=new re(new aa(14,48),new Mt({color:725536,roughness:.62,metalness:.45}));l.rotation.x=-Math.PI*.5,l.position.y=-.24,this.scene.add(l);const h=new Vf(20,20,1981023,1122360);h.position.y=-.24+.01,this.scene.add(h);const u=new re(new Ln(Re.PEDESTAL_RADIUS*.94,Re.PEDESTAL_RADIUS*1.12,Re.PEDESTAL_HEIGHT,36),new Mt({color:1450552,roughness:.38,metalness:.65}));u.position.y=-.24*.5,this.scene.add(u);const d=new re(new Ln(Re.PEDESTAL_RADIUS*.88,Re.PEDESTAL_RADIUS*.92,.04,36),new Mt({color:1978189,roughness:.35,metalness:.55}));d.position.y=-.02,this.scene.add(d);const f=new Ni(Re.PEDESTAL_RADIUS*.84,Re.PEDESTAL_RADIUS*.92,40);f.rotateX(-Math.PI*.5),this.holoRingInner=new re(f,new Pe({color:3718648,transparent:!0,opacity:.72,side:Rt,blending:ut,depthWrite:!1})),this.holoRingInner.position.y=.015,this.scene.add(this.holoRingInner),this.holoRingOuter=new re(new li(Re.PEDESTAL_RING_OUTER,.028,8,56),new Pe({color:3718648,transparent:!0,opacity:.52,blending:ut,depthWrite:!1})),this.holoRingOuter.rotation.x=Math.PI*.5,this.holoRingOuter.position.y=.08,this.scene.add(this.holoRingOuter);const g=new re(new Ln(Re.PEDESTAL_RADIUS*.96,Re.PEDESTAL_RADIUS*.96,.52,36,1,!0),new Pe({color:2282478,transparent:!0,opacity:.09,side:Rt,blending:ut,depthWrite:!1}));g.position.y=.26,this.scene.add(g),this.swapWaveMat=new Pe({color:8246268,transparent:!0,opacity:0,side:Rt,blending:ut,depthWrite:!1});const _=new Ni(.75,1,36);_.rotateX(-Math.PI*.5),this.swapWaveRing=new re(_,this.swapWaveMat),this.swapWaveRing.visible=!1,this.scene.add(this.swapWaveRing),this.scene.add(this.turntable),this.canvas.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("pointermove",this.onPointerMove),window.addEventListener("pointerup",this.onPointerUp),this.canvas.addEventListener("wheel",this.onWheel,{passive:!1})}scene;camera;turntable=new lt;holoRingOuter;holoRingInner;swapWaveRing;swapWaveMat;underLight;mechaRoot=null;mechaRig=null;currentKey="";currentLoadout=null;animator=new $h;previewYaw=.45;targetZoom=Re.CAMERA_DEFAULT_DIST;currentZoom=Re.CAMERA_DEFAULT_DIST;isDragging=!1;lastPointerX=0;idleTimerSec=Re.IDLE_AUTOROTATE_DELAY_SEC;swapPulseTimer=0;active=!1;fakeOpponentPos={x:0,y:1,z:5};setActive(e){this.active=e,e||(this.isDragging=!1,this.canvas.style.cursor="default")}resize(e,t){this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix()}setLoadout(e,t){const n=`${e.body}|${e.gun}|${e.legs}|${e.paint??"factory"}`,i=n!==this.currentKey;this.currentLoadout={...e},(i||!this.mechaRoot)&&(this.mechaRoot&&this.turntable.remove(this.mechaRoot),this.mechaRoot=this.assets.assembleRoboModel(this.models,e),this.mechaRig=Jh(this.mechaRoot),this.turntable.add(this.mechaRoot),this.currentKey=n),t&&(this.swapPulseTimer=Re.SWAP_PULSE_DURATION_SEC)}update(e,t){const n=Ge(t,.001,.05);this.isDragging||(this.idleTimerSec+=n,this.idleTimerSec>=Re.IDLE_AUTOROTATE_DELAY_SEC&&(this.previewYaw+=Re.AUTO_ROTATE_SPEED*n)),this.turntable.rotation.y=this.previewYaw,this.holoRingOuter.rotation.z+=Re.PEDESTAL_HOLO_SPEED*n,this.holoRingOuter.position.y=.09+Math.sin(e*2.2)*.03;let i=0;if(this.swapPulseTimer>0){this.swapPulseTimer=Math.max(0,this.swapPulseTimer-n);const c=1-this.swapPulseTimer/Re.SWAP_PULSE_DURATION_SEC;i=Math.sin(c*Math.PI),this.swapWaveRing.visible=!0,this.swapWaveRing.position.y=.08+c*1.65,this.swapWaveRing.scale.setScalar(.9+c*.95),this.swapWaveMat.opacity=(1-c)*.85,this.underLight.intensity=Re.UNDER_LIGHT_INTENSITY+i*1.6}else this.swapWaveRing.visible=!1,this.underLight.intensity=Re.UNDER_LIGHT_INTENSITY+Math.sin(e*2.6)*.22;if(this.mechaRoot&&this.mechaRig&&this.currentLoadout){const c=this.makePreviewRoboState(this.currentLoadout);this.animator.update(this.mechaRig,this.mechaRoot,c,this.fakeOpponentPos,e,n,i)}const s=1-Math.exp(-10*n);this.currentZoom+=(this.targetZoom-this.currentZoom)*s;const o=window.innerWidth>860?Re.CAMERA_VIEW_OFFSET_X:0;this.camera.position.set(o,Re.CAMERA_ELEVATION_Y,this.currentZoom),this.camera.lookAt(o,Re.CAMERA_LOOK_Y,0)}makePreviewRoboState(e){const t=Ot[e.body];return{id:0,name:t.name,loadout:e,pos:{x:0,y:0,z:0},vel:{x:0,y:0,z:0},facingYaw:0,grounded:!0,onObstacle:!1,hp:t.maxHp,maxHp:t.maxHp,downGauge:0,downThreshold:t.downThreshold,ticksSinceHit:999,lifeState:"active",stateTimer:0,hitFlashFrames:0,freezeFrames:0,landingLagFrames:0,airJumpsUsed:0,airDashesUsed:0,dashPhase:"none",dashPhaseTimer:0,dashCooldown:0,dashDirX:0,dashDirZ:1,actionKind:"none",actionStartup:0,actionRecovery:0,gunBurstRemaining:0,gunBurstTimer:0,gunCooldown:0,bombCooldown:0,podCooldown:0,recoilAmount:0,moveCycle:0,knockdownSpin:0,tiltX:0,tiltZ:0}}onPointerDown=e=>{!this.active||e.button!==0||(this.isDragging=!0,this.lastPointerX=e.clientX,this.idleTimerSec=0,this.canvas.style.cursor="grabbing")};onPointerMove=e=>{if(!this.active)return;if(!this.isDragging){this.canvas.style.cursor="grab";return}const t=e.clientX-this.lastPointerX;this.lastPointerX=e.clientX,this.previewYaw+=t*Re.ORBIT_DRAG_SENSITIVITY,this.idleTimerSec=0};onPointerUp=()=>{this.isDragging&&(this.isDragging=!1,this.active&&(this.canvas.style.cursor="grab"))};onWheel=e=>{this.active&&(e.preventDefault(),this.targetZoom=Ge(this.targetZoom+e.deltaY*Re.ZOOM_WHEEL_SENSITIVITY,Re.CAMERA_MIN_DIST,Re.CAMERA_MAX_DIST))}}function C0(r){const t=document.createElement("canvas");t.width=256,t.height=256;const n=t.getContext("2d");n&&(n.fillStyle="rgb(128, 128, 255)",n.fillRect(0,0,256,256));const i=new ra(t);return i.anisotropy=4,r&&(i.wrapS=Tn,i.wrapT=Tn),i.needsUpdate=!0,{normalTex:i,updateFromImage:(a,o)=>{const c=document.createElement("canvas");c.width=256,c.height=256;const l=c.getContext("2d");if(!l||!n)return;l.drawImage(a,0,0,256,256);const h=l.getImageData(0,0,256,256).data,u=n.createImageData(256,256),d=u.data,f=new Float32Array(256*256);for(let _=0;_<256*256;_++){const m=_*4;f[_]=(h[m]*.299+h[m+1]*.587+h[m+2]*.114)/255}const g=(_,m)=>{const p=(_%256+256)%256,v=(m%256+256)%256;return f[v*256+p]};for(let _=0;_<256;_++)for(let m=0;m<256;m++){const p=g(m-1,_-1),v=g(m,_-1),M=g(m+1,_-1),x=g(m-1,_),b=g(m+1,_),T=g(m-1,_+1),R=g(m,_+1),C=g(m+1,_+1),E=(M+2*b+C-(p+2*x+T))*o,S=(T+2*R+C-(p+2*v+M))*o,I=1,B=1/Math.hypot(E,S,I),U=(_*256+m)*4;d[U]=Math.round((-E*B*.5+.5)*255),d[U+1]=Math.round((-S*B*.5+.5)*255),d[U+2]=Math.round((I*B*.5+.5)*255),d[U+3]=255}n.putImageData(u,0,0),i.needsUpdate=!0}}}function Gr(r,e,t,n){const{normalTex:i,updateFromImage:s}=C0(t),a=r.load(e,o=>{o.image instanceof HTMLImageElement&&s(o.image,n)});return a.colorSpace=It,a.anisotropy=4,t&&(a.wrapS=Tn,a.wrapT=Tn),{map:a,normalMap:i}}function ja(r,e){const t=r.load(e);return t.colorSpace=It,t.anisotropy=4,t}function L0(r){const e=new Yo(r),t=new rc;t.background=new Le(726310);const n=new re(new Yn(18,8),new Pe({color:16777215,side:Rt}));n.position.set(0,10,2),n.rotation.x=Math.PI*.5,t.add(n);const i=new re(new Yn(16,10),new Pe({color:3718648,side:Rt}));i.position.set(-12,3,0),i.rotation.y=Math.PI*.5,t.add(i);const s=new re(new Yn(16,10),new Pe({color:16498468,side:Rt}));s.position.set(12,4,-2),s.rotation.y=-Math.PI*.5,t.add(s);const a=new re(new Yn(20,8),new Pe({color:9684477,side:Rt}));a.position.set(0,5,-13),t.add(a);const o=new re(new Yn(24,24),new Pe({color:1976635,side:Rt}));o.position.set(0,-8,0),o.rotation.x=-Math.PI*.5,t.add(o);const c=e.fromScene(t,.04);return e.dispose(),c.texture}function I0(){const r=new Hh,e=Gr(r,"textures/arena-orbital-floor.jpg",!1,2.2),t=Gr(r,"textures/arena-urban-floor.jpg",!1,2),n=Gr(r,"textures/mecha-armor-panel.jpg",!0,2.8),i=Gr(r,"textures/weapon-metal.jpg",!0,3);return{holosseumFloorMap:P0(Y.FLOOR_TEX_SIZE),orbitalFloorMap:e.map,orbitalFloorNormalMap:e.normalMap,urbanFloorMap:t.map,urbanFloorNormalMap:t.normalMap,colonySkyboxMap:ja(r,"textures/arena-colony-skybox.jpg"),mechaArmorMap:n.map,mechaArmorNormalMap:n.normalMap,weaponMetalMap:i.map,weaponMetalNormalMap:i.normalMap,beamFlareMap:ja(r,"textures/beam-flare-sprite.jpg"),lightningArcMap:ja(r,"textures/lightning-arc-sprite.jpg"),wallMap:D0(Y.WALL_TEX_SIZE),obstacleMap:N0(Y.OBSTACLE_TEX_SIZE)}}function P0(r){const e=document.createElement("canvas");e.width=r,e.height=r;const t=e.getContext("2d");if(t){const i=r*.5,s=r*.5,a=t.createRadialGradient(i,s,r*.04,i,s,r*.72);a.addColorStop(0,"#1e3250"),a.addColorStop(.45,"#132036"),a.addColorStop(.85,"#0d1628"),a.addColorStop(1,"#09101e"),t.fillStyle=a,t.fillRect(0,0,r,r);const o=12,c=r/o;for(let u=0;u<o;u++)for(let d=0;d<o;d++){const f=u*c,g=d*c;(u+d)%2===0&&(t.fillStyle="rgba(148, 197, 255, 0.03)",t.fillRect(f+2,g+2,c-4,c-4)),t.strokeStyle="rgba(56, 189, 248, 0.14)",t.lineWidth=1,t.strokeRect(f+.5,g+.5,c-1,c-1),t.fillStyle="rgba(148, 197, 255, 0.22)";const _=5;t.fillRect(f+_,g+_,2,2),t.fillRect(f+c-_-2,g+_,2,2),t.fillRect(f+_,g+c-_-2,2,2),t.fillRect(f+c-_-2,g+c-_-2,2,2)}t.strokeStyle="rgba(56, 189, 248, 0.34)",t.lineWidth=2,t.beginPath(),t.moveTo(i,r*.07),t.lineTo(i,r*.93),t.moveTo(r*.07,s),t.lineTo(r*.93,s),t.stroke();const l=[{r:r*.07,alpha:.52,width:2.2},{r:r*.15,alpha:.36,width:1.8},{r:r*.28,alpha:.22,width:1.5}];for(const u of l)t.strokeStyle=`rgba(56, 189, 248, ${u.alpha})`,t.lineWidth=u.width,t.beginPath(),t.arc(i,s,u.r,0,Math.PI*2),t.stroke();const h=Math.max(10,Math.floor(r*.032));t.save(),t.fillStyle="rgba(12, 22, 40, 0.92)",t.fillRect(0,0,r,h),t.fillRect(0,r-h,r,h),t.fillRect(0,0,h,r),t.fillRect(r-h,0,h,r),t.beginPath(),t.rect(0,0,r,h),t.rect(0,r-h,r,h),t.rect(0,0,h,r),t.rect(r-h,0,h,r),t.clip(),t.strokeStyle="rgba(251, 191, 36, 0.42)",t.lineWidth=6;for(let u=-r;u<r*2;u+=22)t.beginPath(),t.moveTo(u,0),t.lineTo(u+r,r),t.stroke();t.restore(),t.strokeStyle="rgba(56, 189, 248, 0.72)",t.lineWidth=2.5,t.strokeRect(h+1,h+1,r-(h+1)*2,r-(h+1)*2)}const n=new ra(e);return n.colorSpace=It,n.anisotropy=4,n.needsUpdate=!0,n}function D0(r){const e=document.createElement("canvas");e.width=r,e.height=r;const t=e.getContext("2d");if(t){t.clearRect(0,0,r,r);const i=t.createLinearGradient(0,0,0,r);i.addColorStop(0,"rgba(56, 189, 248, 0.62)"),i.addColorStop(.12,"rgba(56, 189, 248, 0.14)"),i.addColorStop(.55,"rgba(56, 189, 248, 0.06)"),i.addColorStop(.88,"rgba(56, 189, 248, 0.22)"),i.addColorStop(1,"rgba(125, 211, 252, 0.72)"),t.fillStyle=i,t.fillRect(0,0,r,r),t.fillStyle="rgba(186, 230, 253, 0.16)";for(let s=0;s<r;s+=6)t.fillRect(0,s,r,1.5);t.strokeStyle="rgba(125, 211, 252, 0.2)",t.lineWidth=1;for(let s=-r;s<r*2;s+=24)t.beginPath(),t.moveTo(s,0),t.lineTo(s+r,r),t.stroke(),t.beginPath(),t.moveTo(s,r),t.lineTo(s+r,0),t.stroke();t.fillStyle="rgba(186, 230, 253, 0.85)",t.fillRect(0,0,r,4),t.fillRect(0,r-5,r,5)}const n=new ra(e);return n.colorSpace=It,n.wrapS=Tn,n.wrapT=Kn,n.repeat.set(4,1),n.needsUpdate=!0,n}function N0(r){const e=document.createElement("canvas");e.width=r,e.height=r;const t=e.getContext("2d");if(t){const i=t.createLinearGradient(0,0,0,r);i.addColorStop(0,"#3a4c68"),i.addColorStop(.5,"#27354c"),i.addColorStop(1,"#1a2436"),t.fillStyle=i,t.fillRect(0,0,r,r);const s=Math.floor(r*.08);t.strokeStyle="rgba(148, 197, 255, 0.28)",t.lineWidth=3,t.strokeRect(s,s,r-s*2,r-s*2)}const n=new ra(e);return n.colorSpace=It,n.anisotropy=4,n.needsUpdate=!0,n}class O0{instancedParticles;particles=[];particleCursor=0;rings=[];ringCursor=0;flares=[];flareCursor=0;beamFlareTex=null;lightningArcTex=null;dummy=new Et;tmpColor=new Le;constructor(e,t,n){this.beamFlareTex=t??null,this.lightningArcTex=n??null;const i=new oa(.5,0),s=new Pe({color:16777215,transparent:!0,opacity:.94,blending:ut,depthWrite:!1});this.instancedParticles=new Ph(i,s,Ue.PARTICLE_POOL_SIZE),this.instancedParticles.frustumCulled=!1,this.instancedParticles.instanceMatrix.setUsage(Qu),this.dummy.position.set(0,-100,0),this.dummy.scale.set(0,0,0),this.dummy.updateMatrix();for(let o=0;o<Ue.PARTICLE_POOL_SIZE;o++)this.particles.push({active:!1,x:0,y:-100,z:0,vx:0,vy:0,vz:0,age:0,life:.1,baseScale:.1,gravityScale:1,rotX:0,rotY:0,spin:0,color:new Le(16777215)}),this.instancedParticles.setMatrixAt(o,this.dummy.matrix),this.instancedParticles.setColorAt(o,this.tmpColor.setHex(16777215));this.instancedParticles.instanceMatrix.needsUpdate=!0,this.instancedParticles.instanceColor&&(this.instancedParticles.instanceColor.needsUpdate=!0),e.add(this.instancedParticles);const a=new Ni(.68,1,24);a.rotateX(-Math.PI*.5);for(let o=0;o<Ue.RING_POOL_SIZE;o++){const c=new Pe({color:16777215,transparent:!0,opacity:0,side:Rt,blending:ut,depthWrite:!1}),l=new re(a,c);l.visible=!1,e.add(l),this.rings.push({active:!1,mesh:l,material:c,age:0,life:Ue.RING_DEFAULT_LIFE,startScale:.3,endScale:2,riseSpeed:0})}for(let o=0;o<Ue.FLARE_POOL_SIZE;o++){const c=new ss({map:this.beamFlareTex,color:16777215,transparent:!0,opacity:0,blending:ut,depthWrite:!1}),l=new is(c);l.visible=!1,e.add(l),this.flares.push({active:!1,sprite:l,material:c,age:0,life:Ue.FLARE_DEFAULT_LIFE,startScale:1,endScale:2.6})}}emit(e){switch(e.kind){case"hit":this.emitHit(e);break;case"blast":this.emitBlast(e);break;case"jump":this.emitJump(e);break;case"land":this.emitLand(e);break;case"dash":this.emitDash(e);break;case"rebirth":this.emitRebirth(e);break}}update(e){const t=Math.min(e,.05),n=Math.pow(Ue.PARTICLE_DRAG,t*60);let i=!1;for(let s=0;s<this.particles.length;s++){const a=this.particles[s];if(!a.active)continue;if(i=!0,a.age+=t,a.age>=a.life){a.active=!1,this.dummy.position.set(0,-100,0),this.dummy.scale.set(0,0,0),this.dummy.updateMatrix(),this.instancedParticles.setMatrixAt(s,this.dummy.matrix);continue}a.vy-=Ue.PARTICLE_GRAVITY*a.gravityScale*t,a.vx*=n,a.vz*=n,a.x+=a.vx*t,a.y=Math.max(.04,a.y+a.vy*t),a.z+=a.vz*t,a.rotX+=a.spin*t,a.rotY+=a.spin*.7*t;const o=a.age/a.life,c=a.baseScale*(1-o*o);this.dummy.position.set(a.x,a.y,a.z),this.dummy.rotation.set(a.rotX,a.rotY,0),this.dummy.scale.setScalar(Math.max(.001,c)),this.dummy.updateMatrix(),this.instancedParticles.setMatrixAt(s,this.dummy.matrix)}i&&(this.instancedParticles.instanceMatrix.needsUpdate=!0);for(const s of this.rings){if(!s.active)continue;if(s.age+=t,s.age>=s.life){s.active=!1,s.mesh.visible=!1;continue}const a=s.age/s.life,o=1-Math.pow(1-a,2.2),c=s.startScale+(s.endScale-s.startScale)*o;s.mesh.scale.setScalar(c),s.mesh.position.y+=s.riseSpeed*t,s.material.opacity=(1-a)*.82}for(const s of this.flares){if(!s.active)continue;if(s.age+=t,s.age>=s.life){s.active=!1,s.sprite.visible=!1;continue}const a=s.age/s.life,o=s.startScale+(s.endScale-s.startScale)*Math.sqrt(a);s.sprite.scale.set(o,o,1),s.material.opacity=(1-a)*(1-a*.4)}}emitTrailSpark(e,t,n,i,s,a,o,c=.085){this.spawnParticle(e+(Math.random()-.5)*.18,t+(Math.random()-.5)*.18,n+(Math.random()-.5)*.18,i*.18+(Math.random()-.5)*3.4,s*.18+(Math.random()-.5)*3.4,a*.18+(Math.random()-.5)*3.4,.16+Math.random()*.12,c*(.75+Math.random()*.6),.15,o)}emitMuzzleBurst(e,t,n,i){this.spawnFlare(e,t,n,.8,2.2,.14,i,!0),this.spawnRing(e,Math.max(.08,t*.4),n,.18,1.05,.16,i,.1);for(let s=0;s<4;s++)this.spawnParticle(e,t,n,(Math.random()-.5)*6.5,(Math.random()-.3)*5,(Math.random()-.5)*6.5,.16,.09,.2,i)}emitHit(e){const t=e.isFreeze?Ue.HIT_FREEZE_COLOR:e.color,n=Math.round(Ue.HIT_PARTICLE_COUNT*e.scale);for(let i=0;i<n;i++){const s=i/Math.max(1,n)*Math.PI*2+Math.random()*.6,a=(Math.random()-.25)*1.1,o=Ue.HIT_PARTICLE_SPEED*(.55+Math.random()*.75)*e.scale;this.spawnParticle(e.pos.x,e.pos.y,e.pos.z,Math.cos(s)*Math.cos(a)*o,Math.sin(a)*o+1.8,Math.sin(s)*Math.cos(a)*o,Ue.HIT_PARTICLE_LIFE*(.8+Math.random()*.4),Ue.HIT_PARTICLE_SIZE*e.scale,e.isFreeze?.35:.85,t)}this.spawnRing(e.pos.x,e.pos.y,e.pos.z,.2,1.35*e.scale,Ue.RING_DEFAULT_LIFE*.65,t,.4),this.spawnFlare(e.pos.x,e.pos.y,e.pos.z,.95*e.scale,2.6*e.scale,Ue.FLARE_DEFAULT_LIFE,t,!0)}emitBlast(e){const t=Ue.BLAST_PARTICLE_COUNT,n=Math.max(.7,e.scale/2.4);for(let i=0;i<t;i++){const s=i/t*Math.PI*2+Math.random()*.4,a=(Math.random()-.15)*1.25,o=Ue.BLAST_PARTICLE_SPEED*(.45+Math.random()*.75)*n;this.spawnParticle(e.pos.x,e.pos.y,e.pos.z,Math.cos(s)*Math.cos(a)*o,Math.max(1.2,Math.sin(a)*o+3),Math.sin(s)*Math.cos(a)*o,Ue.BLAST_PARTICLE_LIFE*(.75+Math.random()*.45),Ue.BLAST_PARTICLE_SIZE*(.8+Math.random()*.5)*n,.75,e.color)}this.spawnRing(e.pos.x,Math.max(.06,e.pos.y*.25),e.pos.z,.4,e.scale*1.25,Ue.RING_DEFAULT_LIFE,e.color,.2),this.spawnFlare(e.pos.x,Math.max(.5,e.pos.y),e.pos.z,1.6*n,4.4*n,Ue.FLARE_DEFAULT_LIFE*1.45,e.color)}emitJump(e){const t=Ue.JUMP_PARTICLE_COUNT;for(let n=0;n<t;n++){const i=n/t*Math.PI*2,s=Ue.JUMP_PARTICLE_SPEED*(.7+Math.random()*.4)*e.scale;this.spawnParticle(e.pos.x+Math.cos(i)*.22,e.pos.y+.08,e.pos.z+Math.sin(i)*.22,Math.cos(i)*s,-.6+Math.random()*1.4,Math.sin(i)*s,Ue.JUMP_PARTICLE_LIFE,Ue.JUMP_PARTICLE_SIZE*e.scale,.2,e.color)}this.spawnRing(e.pos.x,e.pos.y+.05,e.pos.z,.35,1.35*e.scale,Ue.RING_DEFAULT_LIFE*.8,e.color,-.15)}emitLand(e){const t=Ue.LAND_PARTICLE_COUNT;for(let n=0;n<t;n++){const i=n/t*Math.PI*2+Math.random()*.25,s=Ue.LAND_PARTICLE_SPEED*(.65+Math.random()*.45)*e.scale;this.spawnParticle(e.pos.x+Math.cos(i)*.26,e.pos.y+.06,e.pos.z+Math.sin(i)*.26,Math.cos(i)*s,.9+Math.random()*1.3,Math.sin(i)*s,Ue.LAND_PARTICLE_LIFE,Ue.LAND_PARTICLE_SIZE*e.scale,.5,e.color)}this.spawnRing(e.pos.x,e.pos.y+.04,e.pos.z,.42,1.55*e.scale,Ue.RING_DEFAULT_LIFE*.72,e.color,0)}emitDash(e){const t=e.dir?-e.dir.x:0,n=e.dir?-e.dir.z:-1,i=Ue.DASH_PARTICLE_COUNT;for(let s=0;s<i;s++){const a=(Math.random()-.5)*.55,o=(Math.random()-.5)*.45,c=(Math.random()-.5)*.55,l=Ue.DASH_PARTICLE_SPEED*(.65+Math.random()*.65)*e.scale;this.spawnParticle(e.pos.x,e.pos.y,e.pos.z,(t+a)*l,o*l*.5+.4,(n+c)*l,Ue.DASH_PARTICLE_LIFE*(.75+Math.random()*.45),Ue.DASH_PARTICLE_SIZE*e.scale,.1,e.color)}this.spawnRing(e.pos.x,Math.max(.08,e.pos.y*.5),e.pos.z,.3,1.45*e.scale,Ue.RING_DEFAULT_LIFE*.75,e.color,.25),this.spawnFlare(e.pos.x+t*.35,e.pos.y,e.pos.z+n*.35,.85,2.1,Ue.FLARE_DEFAULT_LIFE*.9,e.color)}emitRebirth(e){const t=Ue.REBIRTH_PARTICLE_COUNT;for(let n=0;n<t;n++){const i=n/t*Math.PI*2,s=Ue.REBIRTH_PARTICLE_SPEED*(.7+Math.random()*.45);this.spawnParticle(e.pos.x+Math.cos(i)*.4,e.pos.y+.25,e.pos.z+Math.sin(i)*.4,Math.cos(i)*s,2.5+Math.random()*3.8,Math.sin(i)*s,Ue.REBIRTH_PARTICLE_LIFE,Ue.REBIRTH_PARTICLE_SIZE*1.15,.15,e.color)}this.spawnRing(e.pos.x,e.pos.y+.12,e.pos.z,.5,3.8*(e.scale/1.5),Ue.REBIRTH_RING_LIFE,e.color,.8),this.spawnRing(e.pos.x,e.pos.y+.55,e.pos.z,.4,2.6*(e.scale/1.5),Ue.REBIRTH_RING_LIFE*.85,16777215,1.3),this.spawnFlare(e.pos.x,e.pos.y+.9,e.pos.z,1.4,3.8,Ue.REBIRTH_RING_LIFE*.75,e.color)}spawnParticle(e,t,n,i,s,a,o,c,l,h){const u=this.particleCursor;this.particleCursor=(this.particleCursor+1)%this.particles.length;const d=this.particles[u];d.active=!0,d.x=e,d.y=t,d.z=n,d.vx=i,d.vy=s,d.vz=a,d.age=0,d.life=o,d.baseScale=c,d.gravityScale=l,d.rotX=Math.random()*Math.PI,d.rotY=Math.random()*Math.PI,d.spin=(Math.random()-.5)*14,d.color.setHex(h),this.instancedParticles.setColorAt(u,d.color),this.instancedParticles.instanceColor&&(this.instancedParticles.instanceColor.needsUpdate=!0)}spawnRing(e,t,n,i,s,a,o,c){const l=this.ringCursor;this.ringCursor=(this.ringCursor+1)%this.rings.length;const h=this.rings[l];h.active=!0,h.age=0,h.life=a,h.startScale=i,h.endScale=s,h.riseSpeed=c,h.material.color.setHex(o),h.material.opacity=.85,h.mesh.position.set(e,t,n),h.mesh.scale.setScalar(i),h.mesh.visible=!0}spawnFlare(e,t,n,i,s,a,o,c=!1){const l=this.flareCursor;this.flareCursor=(this.flareCursor+1)%this.flares.length;const h=this.flares[l];h.active=!0,h.age=0,h.life=a,h.startScale=i,h.endScale=s,h.material.map=c&&this.lightningArcTex?this.lightningArcTex:this.beamFlareTex,h.material.rotation=Math.random()*Math.PI*2,h.material.color.setHex(o),h.material.opacity=1,h.sprite.position.set(e,t,n),h.sprite.scale.set(i,i,1),h.sprite.visible=!0}}class F0{constructor(e,t,n){this.assets=t,this.models=n,this.renderer=new R0({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,Y.MAX_PIXEL_RATIO)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setClearColor(Y.CLEAR_COLOR),this.renderer.toneMapping=ih,this.renderer.toneMappingExposure=1.08,this.scene=new rc,this.scene.fog=new $s(Y.FOG_COLOR,Y.FOG_NEAR,Y.FOG_FAR),this.camera=new qt(bt.FOV,window.innerWidth/window.innerHeight,bt.NEAR,bt.FAR),this.camera.position.copy(this.camPos),this.camera.lookAt(this.camLook),this.beamCoreGeom.rotateX(Math.PI*.5),this.beamAuraGeom.rotateX(Math.PI*.5),this.gunTrailGeom.rotateX(-Math.PI*.5),this.dolphinPodGeom.rotateX(Math.PI*.5),this.shadowGeom.rotateX(-Math.PI*.5),this.dangerRingGeom.rotateX(-Math.PI*.5),this.textures=I0(),this.assets.setSurfaceTextures({mechaArmorMap:this.textures.mechaArmorMap,mechaArmorNormalMap:this.textures.mechaArmorNormalMap,weaponMetalMap:this.textures.weaponMetalMap,weaponMetalNormalMap:this.textures.weaponMetalNormalMap});const i=L0(this.renderer);this.scene.environment=i,this.vfx=new O0(this.scene,this.textures.beamFlareMap,this.textures.lightningArcMap),this.garage=new b0(e,t,n,this.textures.colonySkyboxMap,i),this.buildLights(),this.buildSkyDome(),this.scene.add(this.arenaGroup),this.syncArenaEnvironment(as),window.addEventListener("resize",this.onResize)}renderer;scene;camera;roboVisuals=[null,null];dirLight;fillLight;rimLight;arenaGroup=new lt;currentArenaId=null;skyDome=null;holoDomeGrid=null;outerHoloRingInner=null;outerHoloRingOuter=null;gunMeshes=new Map;bombMeshes=new Map;podMeshes=new Map;blastMeshes=new Map;ghostMeshes=new Map;textures;vfx;garage;animator=new $h;lastRenderTimeMs=performance.now();beamCoreGeom=new Ln(.06,.06,1.15,6);beamAuraGeom=new Ln(.16,.12,1.4,8);sniperRingGeom=new li(.32,.04,6,14);gunWaveGeom=new li(.32,.085,6,16);gunFlameGeom=new dc(.28,0);gunTrailGeom=new ta(.14,Y.GUN_TRAIL_LENGTH,6,1,!0);bombGeom=new ci(.32,12,10);bombTrailGeom=new ci(.14,8,6);seekerPodGeom=new oa(.36,0);spiderPodGeom=new Ln(.36,.42,.24,6);satPodGeom=new li(.34,.1,8,14);dolphinPodGeom=new ta(.32,.68,6);wallPodGeom=new vt(.56,.4,.26);blastGeom=new ci(1,16,12);blastWireGeom=new na(1.06,1);shockwaveGeom=new Ln(1,1,1,28,1,!0);wallBlastGeom=new vt(1,1,$e.WALL_BARRIER_THICKNESS);ghostGeom=new uc(.36,.72,4,8);shadowGeom=new aa(.72,18);dangerRingGeom=new Ni(.84,1,28);camPos=new L(0,12,18);camLook=new L(0,1,0);shakeIntensity=0;buildLights(){const e=new Xh(14412542,Y.AMBIENT_INTENSITY);this.scene.add(e);const t=new Vh(Y.HEMI_SKY,Y.HEMI_GROUND,Y.HEMI_INTENSITY);this.scene.add(t),this.dirLight=new Ii(Y.DIR_LIGHT_COLOR,Y.DIR_LIGHT_INTENSITY),this.dirLight.position.set(Y.DIR_LIGHT_POS[0],Y.DIR_LIGHT_POS[1],Y.DIR_LIGHT_POS[2]),this.scene.add(this.dirLight),this.fillLight=new Ii(Y.FILL_LIGHT_COLOR,Y.FILL_LIGHT_INTENSITY),this.fillLight.position.set(Y.FILL_LIGHT_POS[0],Y.FILL_LIGHT_POS[1],Y.FILL_LIGHT_POS[2]),this.scene.add(this.fillLight),this.rimLight=new Ii(Y.RIM_LIGHT_COLOR,Y.RIM_LIGHT_INTENSITY),this.rimLight.position.set(Y.RIM_LIGHT_POS[0],Y.RIM_LIGHT_POS[1],Y.RIM_LIGHT_POS[2]),this.scene.add(this.rimLight)}buildSkyDome(){const e=new ci(Y.SKYDOME_RADIUS,32,20),t=new Pe({map:this.textures.colonySkyboxMap,side:Wt,fog:!1,color:12113138});this.skyDome=new re(e,t),this.scene.add(this.skyDome);const n=new na(Y.SKYDOME_RADIUS-4,2);this.holoDomeGrid=new Ws(new df(n),new Li({color:3718648,transparent:!0,opacity:Y.HOLO_DOME_GRID_OPACITY,fog:!1})),this.scene.add(this.holoDomeGrid)}clearArenaGroup(){for(;this.arenaGroup.children.length>0;){const e=this.arenaGroup.children[0];this.arenaGroup.remove(e)}this.outerHoloRingInner=null,this.outerHoloRingOuter=null}syncArenaEnvironment(e){if(this.currentArenaId===e)return;this.currentArenaId=e,this.clearArenaGroup();const t=Cn[e];this.renderer.setClearColor(t.clearColor),this.scene.fog=new $s(t.fogColor,Y.FOG_NEAR,Y.FOG_FAR),this.dirLight.color.setHex(t.keyLightColor),this.dirLight.intensity=t.keyLightIntensity,this.fillLight.color.setHex(t.fillLightColor),this.rimLight.color.setHex(t.rimLightColor);const n=Ce.HALF_WIDTH*2,i=Ce.HALF_DEPTH*2,s=e==="orbital"?this.textures.orbitalFloorMap:e==="urban"?this.textures.urbanFloorMap:this.textures.holosseumFloorMap,a=e==="orbital"?this.textures.orbitalFloorNormalMap:e==="urban"?this.textures.urbanFloorNormalMap:null,o=new Mt({color:t.floorTint,map:s,normalMap:a,normalScale:new le(Y.FLOOR_NORMAL_SCALE,Y.FLOOR_NORMAL_SCALE),roughness:e==="urban"?.68:.44,metalness:e==="urban"?.22:.42,envMapIntensity:Y.ENV_MAP_INTENSITY*.85}),c=new re(new vt(n,.5,i),o);c.position.set(0,-.25,0),this.arenaGroup.add(c);const l=new Mt({color:Y.BASE_COLOR,map:this.textures.weaponMetalMap,roughness:.52,metalness:.58}),h=new Pe({color:t.wallEdgeColor,transparent:!0,opacity:.72}),u=new re(new vt(n+Y.BASE_UPPER_MARGIN*2,Y.BASE_UPPER_HEIGHT,i+Y.BASE_UPPER_MARGIN*2),l);u.position.set(0,-.5-Y.BASE_UPPER_HEIGHT*.5,0),this.arenaGroup.add(u);const d=new re(new vt(n+Y.BASE_UPPER_MARGIN*2+.14,.1,i+Y.BASE_UPPER_MARGIN*2+.14),h);d.position.set(0,-.52,0),this.arenaGroup.add(d);const f=new re(new vt(n+Y.BASE_LOWER_MARGIN*2,Y.BASE_LOWER_HEIGHT,i+Y.BASE_LOWER_MARGIN*2),l);f.position.set(0,-.5-Y.BASE_UPPER_HEIGHT-Y.BASE_LOWER_HEIGHT*.5,0),this.arenaGroup.add(f),e==="orbital"?this.buildOrbitalHangarDiorama(t.wallEdgeColor):e==="urban"?this.buildUrbanSkylineDiorama(t.wallEdgeColor):this.buildHolosseumDiorama(t.wallEdgeColor);const g=new vt(n,Ce.WALL_HEIGHT,i),_=new Pe({color:t.wallColor,map:this.textures.wallMap,transparent:!0,opacity:e==="holosseum"?Y.WALL_OPACITY:Y.WALL_OPACITY*.72,side:Wt,depthWrite:!1,blending:ut}),m=new Pe({visible:!1}),p=new re(g,[_,_,m,m,_,_]);p.position.set(0,Ce.WALL_HEIGHT*.5,0),this.arenaGroup.add(p);const v=new Ws(new _l(g),new Li({color:t.wallEdgeColor,transparent:!0,opacity:Y.WALL_EDGE_OPACITY}));v.position.copy(p.position),this.arenaGroup.add(v);const M=e==="urban"?this.models.urbanBuilding:this.models.obstacleBlock;for(const x of t.obstacles){const b=this.assets.cloneWithUniqueMaterials(M);b.traverse(T=>{T instanceof re&&T.material instanceof Mt&&(e!=="urban"&&T.material.name==="block_body"?(T.material.map=this.textures.weaponMetalMap,T.material.bumpMap=this.textures.weaponMetalMap,T.material.bumpScale=.02,T.material.color.setHex(9151167),T.material.needsUpdate=!0):e==="urban"&&T.material.name==="urban_concrete"&&(T.material.map=this.textures.mechaArmorMap,T.material.color.setHex(6583435),T.material.needsUpdate=!0))}),b.scale.set(x.width,x.height,x.depth),b.position.set(x.x,Ce.FLOOR_Y,x.z),this.arenaGroup.add(b)}}buildOrbitalHangarDiorama(e){const t=new Mt({color:3885666,map:this.textures.weaponMetalMap,roughness:.45,metalness:.65}),n=new Mt({color:16096779,roughness:.4,metalness:.35}),i=new Pe({color:e,transparent:!0,opacity:.85}),s=[-8.5,0,8.5];for(const a of s){for(const c of[-1,1]){const l=new re(new vt(1.1,11.5,1.3),t);l.position.set(c*14.4,4.8,a),this.arenaGroup.add(l);const h=new re(new vt(1.16,.55,1.36),n);h.position.set(c*14.4,.6,a),this.arenaGroup.add(h);const u=new re(new vt(.16,9.2,.25),i);u.position.set(c*13.78,4.8,a),this.arenaGroup.add(u)}const o=new re(new vt(29.8,.72,.9),t);o.position.set(0,10.6,a),this.arenaGroup.add(o)}this.addOuterHoloRings(e,3718648)}buildUrbanSkylineDiorama(e){const t=new Mt({color:1976635,map:this.textures.mechaArmorMap,roughness:.55,metalness:.4}),n=new Mt({color:1515571,map:this.textures.weaponMetalMap,roughness:.5,metalness:.5}),i=new Pe({color:3718648,transparent:!0,opacity:.75}),s=new Pe({color:16498468,transparent:!0,opacity:.72}),a=new Li({color:e,transparent:!0,opacity:.28}),o=[[-17,-15,4.2,16,4],[-10,-18,5,22,4.5],[-2,-19,4.6,14,4.2],[6,-18,5.4,24,4.4],[15,-16,4.8,18,4.6],[-19,-6,4.4,15,4.8],[-18,4,4.8,20,4.6],[-17,14,4.5,13,4.5],[19,-7,4.6,19,4.6],[18,3,4.4,15,5],[17,14,4.8,17,4.4],[-8,19,5.2,12,4.2],[3,20,4.8,14,4.4]];for(let c=0;c<o.length;c++){const[l,h,u,d,f]=o[c],g=new lt;g.position.set(l,-1.6,h);const _=new vt(u,d,f),m=new re(_,c%2===0?t:n);m.position.y=d*.5,g.add(m);const p=new Ws(new _l(_),a);p.position.y=d*.5,g.add(p);const v=Math.floor(d/3.4),M=c%3===0?s:i;for(let x=1;x<=v;x++){const b=new re(new vt(u+.08,.24,f+.08),M);b.position.y=x*3.1,g.add(b)}this.arenaGroup.add(g)}this.addOuterHoloRings(e,2282478)}buildHolosseumDiorama(e){const t=new Mt({color:Y.PILLAR_BODY_COLOR,map:this.textures.weaponMetalMap,roughness:.42,metalness:.58}),n=new Pe({color:e,transparent:!0,opacity:.88}),i=new vt(Y.PILLAR_WIDTH,Y.PILLAR_HEIGHT,Y.PILLAR_WIDTH),s=new vt(Y.PILLAR_WIDTH*1.06,Y.PILLAR_HEIGHT*.82,.14),a=new vt(Y.PILLAR_WIDTH*1.25,.24,Y.PILLAR_WIDTH*1.25),o=[[-12.9,-12.9],[Y.PILLAR_OFFSET,-12.9],[-12.9,Y.PILLAR_OFFSET],[Y.PILLAR_OFFSET,Y.PILLAR_OFFSET]];for(const[c,l]of o){const h=new lt;h.position.set(c,Y.PILLAR_HEIGHT*.5-.5,l),h.add(new re(i,t)),h.add(new re(s,n));const u=new re(s,n);u.rotation.y=Math.PI*.5,h.add(u);const d=new re(a,n);d.position.y=Y.PILLAR_HEIGHT*.5+.08,h.add(d),this.arenaGroup.add(h)}this.addOuterHoloRings(Y.HOLO_RING_INNER_COLOR,Y.HOLO_RING_OUTER_COLOR)}addOuterHoloRings(e,t){const n=new Pe({color:e,transparent:!0,opacity:.26,blending:ut,depthWrite:!1});this.outerHoloRingInner=new re(new li(Y.HOLO_RING_INNER_RADIUS,Y.HOLO_RING_INNER_TUBE,8,64),n),this.outerHoloRingInner.rotation.x=Math.PI*.5,this.outerHoloRingInner.position.y=Y.HOLO_RING_INNER_Y,this.arenaGroup.add(this.outerHoloRingInner);const i=new Pe({color:t,transparent:!0,opacity:.2,blending:ut,depthWrite:!1});this.outerHoloRingOuter=new re(new li(Y.HOLO_RING_OUTER_RADIUS,Y.HOLO_RING_OUTER_TUBE,8,72),i),this.outerHoloRingOuter.rotation.x=Math.PI*.5,this.outerHoloRingOuter.position.y=Y.HOLO_RING_OUTER_Y,this.arenaGroup.add(this.outerHoloRingOuter)}getLoadoutVisualKey(e){return`${e.body}|${e.gun}|${e.legs}|${e.paint??"factory"}`}syncRobosForLoadout(e){for(let t=0;t<2;t++){const n=e.robos[t],i=this.roboVisuals[t],s=this.getLoadoutVisualKey(n.loadout);i&&i.visualKey===s||(i&&(this.scene.remove(i.root),this.scene.remove(i.shadow)),this.roboVisuals[t]=this.createRoboVisual(n,s))}}createRoboVisual(e,t){const n=new lt,i=this.assets.assembleRoboModel(this.models,e.loadout);n.add(i);const s=[],a=[];i.traverse(m=>{m instanceof re&&m.material instanceof Mt&&(s.push(m.material),a.push(m.material.emissive.clone()))});const o=Jh(i),c=e.id===0?Y.P1_RING_COLOR:Y.P2_RING_COLOR,l=new re(new Ni(.66,.8,24),new Pe({color:c,transparent:!0,opacity:.72,side:Rt}));l.rotation.x=-Math.PI*.5,l.position.y=.03;const h=new re(this.shadowGeom,new Pe({color:198418,transparent:!0,opacity:Y.BLOB_SHADOW_OPACITY,depthWrite:!1}));h.position.y=.025,h.add(l),this.scene.add(h);const u=new re(new ci(1.05,16,12),new Pe({color:Y.SHIELD_COLOR,transparent:!0,opacity:Y.SHIELD_OPACITY,wireframe:!0}));u.position.y=.85,u.visible=!1,n.add(u);const d=fn[e.loadout.gun],f=new is(new ss({map:this.textures.beamFlareMap,color:d.color,transparent:!0,opacity:.95,blending:ut,depthWrite:!1}));f.visible=!1;const g=new is(new ss({map:this.textures.lightningArcMap,color:d.color,transparent:!0,opacity:.95,blending:ut,depthWrite:!1}));g.visible=!1;const _=i.getObjectByName("gun_mount");if(_){const m=e.loadout.gun==="sniper"?1.32:e.loadout.gun==="basic"?.96:.82;f.position.set(0,.04,m),g.position.set(0,.04,m+.05),_.add(f,g)}else f.position.set($e.MUZZLE_OFFSET_RIGHT,$e.MUZZLE_OFFSET_Y,$e.MUZZLE_OFFSET_FORWARD+.35),g.position.copy(f.position),n.add(f,g);return this.scene.add(n),{root:n,modelHolder:i,visualKey:t,rig:o,shadow:h,ring:l,shield:u,muzzleFlash:f,muzzleLightning:g,muzzleFlashTimer:0,materials:s,baseEmissives:a}}notifySimEvents(e){e.events.cameraShake>this.shakeIntensity&&(this.shakeIntensity=e.events.cameraShake);for(const t of e.events.muzzleFlashOwner){const n=this.roboVisuals[t];if(n){n.muzzleFlashTimer=5;const i=new L;n.muzzleFlash.getWorldPosition(i);const s=fn[e.robos[t].loadout.gun].color;this.vfx.emitMuzzleBurst(i.x,i.y,i.z,s)}}for(const t of e.events.vfx)this.vfx.emit(t)}updateGaragePreview(e,t){this.garage.setLoadout(e,t)}render(e,t){const n=performance.now(),i=Math.min(.05,Math.max(.001,(n-this.lastRenderTimeMs)/1e3));this.lastRenderTimeMs=n;const s=n*.001;if(this.garage.setActive(t),t){this.garage.update(s,i),this.renderer.render(this.garage.scene,this.garage.camera);return}this.syncArenaEnvironment(e.arenaId),this.skyDome&&(this.skyDome.rotation.y+=Y.SKYDOME_ROTATE_SPEED*i),this.holoDomeGrid&&(this.holoDomeGrid.rotation.y-=Y.SKYDOME_ROTATE_SPEED*1.4*i),this.outerHoloRingInner&&(this.outerHoloRingInner.rotation.z+=Y.HOLO_RING_INNER_SPEED*i),this.outerHoloRingOuter&&(this.outerHoloRingOuter.rotation.z+=Y.HOLO_RING_OUTER_SPEED*i),this.syncRobosForLoadout(e),this.updateRoboVisual(this.roboVisuals[0],e.robos[0],e.robos[1],e.obstacles,e.tickCount,s,i),this.updateRoboVisual(this.roboVisuals[1],e.robos[1],e.robos[0],e.obstacles,e.tickCount,s,i),this.syncGuns(e),this.syncBombs(e,s),this.syncPods(e,s),this.syncBlasts(e),this.syncDashGhosts(e),this.vfx.update(i),this.updateDynamicCamera(e),this.renderer.render(this.scene,this.camera)}updateRoboVisual(e,t,n,i,s,a,o){if(!e)return;const c=Ot[t.loadout.body];if(e.root.position.set(t.pos.x,t.pos.y,t.pos.z),e.root.rotation.set(0,t.facingYaw,0),this.animator.update(e.rig,e.modelHolder,t,n.pos,a,o),e.muzzleFlashTimer>0){e.muzzleFlashTimer--,e.muzzleFlash.visible=!0,e.muzzleLightning.visible=!0;const g=Y.MUZZLE_FLARE_SCALE*(.55+e.muzzleFlashTimer*.24);e.muzzleFlash.scale.set(g,g,1),e.muzzleLightning.scale.set(g*1.25,g*1.25,1);const _=Math.min(1,e.muzzleFlashTimer*.28);e.muzzleFlash.material.opacity=_;const m=e.muzzleLightning.material;m.opacity=_,m.rotation=Math.random()*Math.PI*2}else e.muzzleFlash.visible=!1,e.muzzleLightning.visible=!1;const l=t.lifeState==="rebirth";e.shield.visible=l,l&&(e.shield.rotation.y+=.06),e.modelHolder.visible=!l||Math.floor(s/Y.REBIRTH_BLINK_PERIOD)%2===0;const h=t.dashPhase==="active"&&c.dashStealthAlpha<1;for(let g=0;g<e.materials.length;g++){const _=e.materials[g];t.hitFlashFrames>0?(_.emissive.setHex(16777215),_.emissiveIntensity=.9):t.freezeFrames>0?(_.emissive.setHex(2282478),_.emissiveIntensity=.55):(_.emissive.copy(e.baseEmissives[g]),_.emissiveIntensity=_.name==="visor_glow"?1.85:1);const m=h?c.dashStealthAlpha:1;_.opacity!==m&&(_.transparent=m<1,_.opacity=m,_.needsUpdate=!0)}const u=this.getSurfaceHeightAt(t.pos.x,t.pos.z,t.pos.y,i),d=Math.max(0,t.pos.y-u),f=Ge(1-d*Y.BLOB_SHADOW_HEIGHT_FADE,Y.BLOB_SHADOW_MIN_SCALE,1);e.shadow.position.set(t.pos.x,u+.025,t.pos.z),e.shadow.scale.setScalar(f)}getSurfaceHeightAt(e,t,n,i){for(const s of i)if(Math.abs(e-s.x)<=s.width*.5&&Math.abs(t-s.z)<=s.depth*.5&&n>=s.height-.1)return s.height;return Ce.FLOOR_Y}createElectricArcLine(e){const t=Y.ELECTRIC_ARC_SEGMENTS,n=new Float32Array((t+1)*3),i=new Pt;i.setAttribute("position",new Zt(n,3));const s=new Li({color:e,transparent:!0,opacity:.95,blending:ut,depthWrite:!1});return new er(i,s)}updateElectricArcLine(e,t,n,i){const s=e.geometry.getAttribute("position"),a=s.array,o=Y.ELECTRIC_ARC_SEGMENTS;for(let c=0;c<=o;c++){const l=c/o,h=.45-l*n,u=Math.sin(l*Math.PI),d=t+l*Math.PI*3.4+(Math.random()-.5)*1.1,f=i*u*(.55+Math.random()*.75);a[c*3]=Math.cos(d)*f,a[c*3+1]=Math.sin(d)*f,a[c*3+2]=h}s.needsUpdate=!0}syncGuns(e){const t=new Set,n=performance.now()*.001;for(const i of e.guns){t.add(i.id);let s=this.gunMeshes.get(i.id);const a=i.instantKnockdown&&i.speed>=30;if(!s){const d=new lt,f=[];if(i.kind==="wave"){const M=new re(this.gunWaveGeom,new Pe({color:i.color,transparent:!0,opacity:.88,blending:ut,depthWrite:!1})),x=new re(this.gunWaveGeom,new Pe({color:16777215,transparent:!0,opacity:.9,blending:ut,depthWrite:!1}));x.scale.setScalar(.68),x.rotation.x=Math.PI*.35,d.add(M,x),f.push(M,x)}else if(i.kind==="flame"){const M=new re(this.gunFlameGeom,new Pe({color:16776171}));M.scale.setScalar(.62);const x=new re(this.gunFlameGeom,new Pe({color:i.color,transparent:!0,opacity:.82,blending:ut,depthWrite:!1}));d.add(M,x),f.push(x)}else{const M=new re(this.beamCoreGeom,new Pe({color:16777215})),x=new re(this.beamAuraGeom,new Pe({color:i.color,transparent:!0,opacity:.76,blending:ut,depthWrite:!1}));d.add(M,x);const b=a?3:1;for(let T=0;T<b;T++){const R=new re(this.sniperRingGeom,new Pe({color:T===0?16777215:i.color,transparent:!0,opacity:.72,blending:ut,depthWrite:!1}));R.position.z=-.2-T*.45,R.scale.setScalar(a?.9+T*.32:.72),d.add(R),f.push(R)}}const g=new re(this.gunTrailGeom,new Pe({color:i.color,transparent:!0,opacity:Y.GUN_TRAIL_OPACITY,blending:ut,depthWrite:!1,side:Rt}));g.position.z=-2.15*.52,d.add(g);const _=this.createElectricArcLine(16777215),m=this.createElectricArcLine(i.color);d.add(_,m);const p=new is(new ss({map:this.textures.lightningArcMap,color:i.color,transparent:!0,opacity:.88,blending:ut,depthWrite:!1}));p.position.z=.08,p.scale.set(Y.LIGHTNING_SPRITE_SCALE,Y.LIGHTNING_SPRITE_SCALE,1),d.add(p);const v=new is(new ss({map:this.textures.beamFlareMap,color:i.color,transparent:!0,opacity:.92,blending:ut,depthWrite:!1}));v.position.z=.28,v.scale.set(Y.BEAM_FLARE_SCALE,Y.BEAM_FLARE_SCALE,1),d.add(v),this.scene.add(d),s={group:d,arcLines:[_,m],lightningSprite:p,flareSprite:v,spinRings:f},this.gunMeshes.set(i.id,s)}s.group.position.set(i.pos.x,i.pos.y,i.pos.z),s.group.lookAt(i.pos.x+i.vel.x,i.pos.y+i.vel.y,i.pos.z+i.vel.z);const o=i.radius/.2;s.group.scale.set(o,o,a?o*Y.SNIPER_BEAM_SCALE_Z:o*1.48);const c=a?2.2:1.75,l=i.kind==="wave"?Y.ELECTRIC_ARC_RADIUS*1.45:Y.ELECTRIC_ARC_RADIUS;this.updateElectricArcLine(s.arcLines[0],n*24+i.id,c,l),this.updateElectricArcLine(s.arcLines[1],-n*29+i.id*1.7,c,l*1.15);const h=s.lightningSprite.material;h.rotation=n*14+i.id;const u=.85+.3*Math.sin(n*42+i.id*3);s.lightningSprite.scale.set(Y.LIGHTNING_SPRITE_SCALE*u,Y.LIGHTNING_SPRITE_SCALE*u,1),s.flareSprite.scale.set(Y.BEAM_FLARE_SCALE*(.9+.2*u),Y.BEAM_FLARE_SCALE*(.9+.2*u),1);for(let d=0;d<s.spinRings.length;d++)s.spinRings[d].rotation.z+=d%2===0?.24:-.2;(e.tickCount+i.id)%Y.PROJECTILE_SPARK_INTERVAL===0&&this.vfx.emitTrailSpark(i.pos.x,i.pos.y,i.pos.z,-i.vel.x,-i.vel.y,-i.vel.z,i.color,i.kind==="flame"?.14:.085)}for(const[i,s]of this.gunMeshes)t.has(i)||(this.scene.remove(s.group),s.group.traverse(a=>{a instanceof re||a instanceof is?a.material.dispose():a instanceof er&&(a.geometry.dispose(),a.material.dispose())}),this.gunMeshes.delete(i))}syncBombs(e,t){const n=new Set,i=Y.DANGER_RING_BASE_OPACITY+Math.sin(t*Y.DANGER_RING_PULSE_SPEED)*Y.DANGER_RING_PULSE_OPACITY;for(const s of e.bombs){n.add(s.id);let a=this.bombMeshes.get(s.id);if(!a){const c=new re(this.bombGeom,new Mt({color:s.color,emissive:s.color,emissiveIntensity:.9,roughness:.25,metalness:.4})),l=new re(this.shadowGeom,new Pe({color:198418,transparent:!0,opacity:.42,depthWrite:!1})),h=new re(this.dangerRingGeom,new Pe({color:s.color,transparent:!0,opacity:Y.DANGER_RING_BASE_OPACITY,side:Rt,blending:ut,depthWrite:!1})),u=[];for(let d=0;d<Y.BOMB_TRAIL_BEADS;d++){const f=new re(this.bombTrailGeom,new Pe({color:s.color,transparent:!0,opacity:Y.BOMB_TRAIL_OPACITY*(1-d/(Y.BOMB_TRAIL_BEADS+1)),blending:ut,depthWrite:!1}));this.scene.add(f),u.push(f)}this.scene.add(c),this.scene.add(l),this.scene.add(h),a={mesh:c,shadow:l,dangerRing:h,trailBeads:u},this.bombMeshes.set(s.id,a)}if(a.mesh.position.set(s.pos.x,s.pos.y,s.pos.z),s.isGeoTrap&&s.trapState!=="flying"){a.mesh.scale.set(1.15,.45,1.15),a.mesh.rotation.y+=.08;for(const c of a.trailBeads)c.visible=!1}else{a.mesh.scale.setScalar(1),a.mesh.rotation.x+=.14,a.mesh.rotation.z+=.11;for(let c=0;c<a.trailBeads.length;c++){const l=(c+1)*Y.BOMB_TRAIL_SPACING,h=s.pos.x-s.vel.x*l,u=Math.max(.08,s.pos.y-s.vel.y*l-.5*s.gravity*l*l),d=s.pos.z-s.vel.z*l,f=a.trailBeads[c];f.visible=!0,f.position.set(h,u,d),f.scale.setScalar(1-c*.16)}}const o=this.getSurfaceHeightAt(s.pos.x,s.pos.z,s.pos.y,e.obstacles);a.shadow.position.set(s.pos.x,o+.025,s.pos.z),a.shadow.scale.setScalar(.5),a.dangerRing.position.set(s.pos.x,o+.04,s.pos.z),a.dangerRing.scale.setScalar(s.isGeoTrap&&s.trapState!=="flying"?s.trapTriggerRadius:s.blastRadius),a.dangerRing.material.opacity=i}for(const[s,a]of this.bombMeshes)if(!n.has(s)){this.scene.remove(a.mesh),this.scene.remove(a.shadow),this.scene.remove(a.dangerRing),a.mesh.material.dispose(),a.shadow.material.dispose(),a.dangerRing.material.dispose();for(const o of a.trailBeads)this.scene.remove(o),o.material.dispose();this.bombMeshes.delete(s)}}syncPods(e,t){const n=new Set,i=Y.DANGER_RING_BASE_OPACITY*.8+Math.sin(t*Y.DANGER_RING_PULSE_SPEED*.8)*(Y.DANGER_RING_PULSE_OPACITY*.75);for(const s of e.pods){n.add(s.id);let a=this.podMeshes.get(s.id);if(!a){const c=s.behavior==="seeker"||s.behavior==="twin"?this.seekerPodGeom:s.behavior==="spider"?this.spiderPodGeom:s.behavior==="dolphin"?this.dolphinPodGeom:s.behavior==="wall"?this.wallPodGeom:this.satPodGeom,l=new re(c,new Mt({color:s.color,emissive:s.color,emissiveIntensity:.7,roughness:.3,metalness:.5})),h=new re(this.shadowGeom,new Pe({color:198418,transparent:!0,opacity:.35,depthWrite:!1})),u=new re(this.dangerRingGeom,new Pe({color:s.color,transparent:!0,opacity:Y.DANGER_RING_BASE_OPACITY*.8,side:Rt,blending:ut,depthWrite:!1}));this.scene.add(l),this.scene.add(h),this.scene.add(u),a={mesh:l,shadow:h,dangerRing:u},this.podMeshes.set(s.id,a)}a.mesh.position.set(s.pos.x,s.pos.y,s.pos.z),a.mesh.rotation.y=s.yaw,s.behavior==="satellite"&&(a.mesh.rotation.x=Math.PI*.5);const o=this.getSurfaceHeightAt(s.pos.x,s.pos.z,s.pos.y,e.obstacles);a.shadow.position.set(s.pos.x,o+.025,s.pos.z),a.shadow.scale.setScalar(.45),a.dangerRing.position.set(s.pos.x,o+.038,s.pos.z),a.dangerRing.scale.setScalar(s.phase==="active"?s.blastRadius*.85:s.triggerRadius),a.dangerRing.material.opacity=s.phase==="active"?i:i*.5}for(const[s,a]of this.podMeshes)n.has(s)||(this.scene.remove(a.mesh),this.scene.remove(a.shadow),this.scene.remove(a.dangerRing),a.mesh.material.dispose(),a.shadow.material.dispose(),a.dangerRing.material.dispose(),this.podMeshes.delete(s))}syncBlasts(e){const t=new Set;for(const n of e.blasts){t.add(n.id);let i=this.blastMeshes.get(n.id);if(!i){if(n.shape==="sphere"){const a=new lt,o=new re(this.blastGeom,new Pe({color:16777215,transparent:!0,opacity:.92,blending:ut,depthWrite:!1}));o.scale.setScalar(.58),o.name="blast_core";const c=new re(this.blastGeom,new Pe({color:n.color,transparent:!0,opacity:.65,blending:ut,depthWrite:!1}));c.name="blast_shell";const l=new re(this.blastWireGeom,new Pe({color:n.color,transparent:!0,opacity:.45,wireframe:!0,blending:ut,depthWrite:!1}));l.name="blast_wire",a.add(o,c,l),i=a}else{const a=n.shape==="shockwave"?this.shockwaveGeom:this.wallBlastGeom;i=new re(a,new Pe({color:n.color,transparent:!0,opacity:.68,side:Rt,blending:ut,depthWrite:!1}))}this.scene.add(i),this.blastMeshes.set(n.id,i)}const s=1-n.remainingFrames/Math.max(n.totalFrames,1);if(n.shape==="shockwave"&&i instanceof re){const a=n.radius*($e.SHOCKWAVE_MIN_RADIUS_RATIO+(1-$e.SHOCKWAVE_MIN_RADIUS_RATIO)*Math.min(1,s*1.15));i.position.set(n.pos.x,n.pos.y+n.height*.45,n.pos.z),i.scale.set(a,n.height*(1-s*.45),a),i.material.opacity=Math.pow(Math.max(0,1-s),$e.BLAST_VISUAL_FADE_POWER)*.78}else if(n.shape==="wall"&&i instanceof re){const a=Math.min(1,s*6.5);i.position.set(n.pos.x,n.pos.y+n.height*.5*a,n.pos.z),i.rotation.set(0,n.yaw,0),i.scale.set(n.halfWidth*2,n.height*a,1);const o=n.remainingFrames<18?n.remainingFrames/18:1;i.material.opacity=.52*o}else{const a=n.radius*(.45+.62*Math.sin(Math.min(1,s*1.4)*Math.PI*.5));i.position.set(n.pos.x,n.pos.y,n.pos.z),i.scale.setScalar(a),i.rotation.y+=.04;const o=Math.pow(Math.max(0,1-s),$e.BLAST_VISUAL_FADE_POWER);i.traverse(c=>{if(c instanceof re){const l=c.material;c.name==="blast_core"?l.opacity=Math.max(0,1-s*1.6)*.95:c.name==="blast_wire"?l.opacity=o*.48:l.opacity=o*.68}})}}for(const[n,i]of this.blastMeshes)t.has(n)||(this.scene.remove(i),i.traverse(s=>{s instanceof re&&s.material.dispose()}),this.blastMeshes.delete(n))}syncDashGhosts(e){const t=new Set;for(const n of e.dashGhosts){t.add(n.id);let i=this.ghostMeshes.get(n.id);i||(i=new re(this.ghostGeom,new Pe({color:n.color,transparent:!0,opacity:.35,blending:ut,depthWrite:!1})),this.scene.add(i),this.ghostMeshes.set(n.id,i)),i.position.set(n.pos.x,n.pos.y+Je.ROBO_HEIGHT*.5,n.pos.z),i.rotation.y=n.yaw;const s=i.material;s.opacity=n.remainingFrames/n.totalFrames*.4}for(const[n,i]of this.ghostMeshes)t.has(n)||(this.scene.remove(i),i.material.dispose(),this.ghostMeshes.delete(n))}updateDynamicCamera(e){const t=e.robos[0].pos,n=e.robos[1].pos,i=Ge((t.x+n.x)*.5,-6.5,bt.PAN_CLAMP_X),s=(t.y+n.y)*.5+bt.LOOK_Y_OFFSET,a=Ge((t.z+n.z)*.5,-5.5,bt.PAN_CLAMP_Z),o=Math.hypot(t.x-n.x,t.z-n.z,(t.y-n.y)*.7),c=Ge(bt.DISTANCE_PADDING+o*bt.DISTANCE_FACTOR,bt.MIN_DISTANCE,bt.MAX_DISTANCE),l=i*.82,h=bt.ELEVATION_BASE+c*bt.ELEVATION_FACTOR,u=a+c*bt.Z_OFFSET_RATIO;this.camPos.x+=(l-this.camPos.x)*bt.SMOOTH_POS,this.camPos.y+=(h-this.camPos.y)*bt.SMOOTH_POS,this.camPos.z+=(u-this.camPos.z)*bt.SMOOTH_POS,this.camLook.x+=(i-this.camLook.x)*bt.SMOOTH_LOOK,this.camLook.y+=(s-this.camLook.y)*bt.SMOOTH_LOOK,this.camLook.z+=(a-this.camLook.z)*bt.SMOOTH_LOOK;let d=0,f=0;this.shakeIntensity>.005?(d=(Math.random()*2-1)*this.shakeIntensity,f=(Math.random()*2-1)*this.shakeIntensity,this.shakeIntensity*=bt.SHAKE_DECAY):this.shakeIntensity=0,this.camera.position.set(this.camPos.x+d,this.camPos.y+f,this.camPos.z),this.camera.lookAt(this.camLook)}onResize=()=>{this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.garage.resize(window.innerWidth,window.innerHeight),this.renderer.setSize(window.innerWidth,window.innerHeight)}}function Kl(r,e){if(e===Hu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Ho||e===mh){let t=r.getIndex();if(t===null){const a=[],o=r.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=t.count-2,i=[];if(e===Ho)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}class U0 extends Ts{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new H0(t)}),this.register(function(t){return new V0(t)}),this.register(function(t){return new $0(t)}),this.register(function(t){return new Q0(t)}),this.register(function(t){return new ex(t)}),this.register(function(t){return new X0(t)}),this.register(function(t){return new Y0(t)}),this.register(function(t){return new K0(t)}),this.register(function(t){return new q0(t)}),this.register(function(t){return new G0(t)}),this.register(function(t){return new Z0(t)}),this.register(function(t){return new W0(t)}),this.register(function(t){return new J0(t)}),this.register(function(t){return new j0(t)}),this.register(function(t){return new k0(t)}),this.register(function(t){return new tx(t)}),this.register(function(t){return new nx(t)})}load(e,t,n,i){const s=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=Ks.extractUrlBase(e);a=Ks.resolveURL(l,this.path)}else a=Ks.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){i?i(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Gh(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s;const a={},o={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Qh){try{a[et.KHR_BINARY_GLTF]=new ix(e)}catch(u){i&&i(u);return}s=JSON.parse(a[et.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new gx(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case et.KHR_MATERIALS_UNLIT:a[u]=new z0;break;case et.KHR_DRACO_MESH_COMPRESSION:a[u]=new sx(s,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:a[u]=new rx;break;case et.KHR_MESH_QUANTIZATION:a[u]=new ax;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function B0(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}const et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class k0{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let l;const h=new Le(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],en);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ii(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Wh(h),l.distance=u;break;case"spot":l=new Cf(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Wn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}}class z0{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return Pe}extendParams(e,t,n){const i=[];e.color=new Le(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],en),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,It))}return Promise.all(i)}}class G0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class H0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new le(o,o)}return Promise.all(s)}}class V0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class W0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}}class X0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new Le(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],en)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,It)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}}class Y0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}}class K0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Le().setRGB(o[0],o[1],o[2],en),Promise.all(s)}}class q0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class Z0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new Le().setRGB(o[0],o[1],o[2],en),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,It)),Promise.all(s)}}class j0{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}}class J0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}}class $0{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}}class Q0{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class ex{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class tx{constructor(e){this.name=et.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){const c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class nx{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==un.TRIANGLES&&l.mode!==un.TRIANGLE_STRIP&&l.mode!==un.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(const g of u){const _=new He,m=new L,p=new pi,v=new L(1,1,1),M=new Ph(g.geometry,g.material,d);for(let x=0;x<d;x++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,x),c.SCALE&&v.fromBufferAttribute(c.SCALE,x),M.setMatrixAt(x,_.compose(m,p,v));for(const x in c)if(x==="_COLOR_0"){const b=c[x];M.instanceColor=new Wo(b.array,b.itemSize,b.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);Et.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Qh="glTF",zs=12,ql={JSON:1313821514,BIN:5130562};class ix{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,zs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Qh)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-zs,s=new DataView(e,zs);let a=0;for(;a<i;){const o=s.getUint32(a,!0);a+=4;const c=s.getUint32(a,!0);if(a+=4,c===ql.JSON){const l=new Uint8Array(e,zs+a,o);this.content=n.decode(l)}else if(c===ql.BIN){const l=zs+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class sx{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(const h in a){const u=qo[h]||h.toLowerCase();o[u]=a[h]}for(const h in e.attributes){const u=qo[h]||h.toLowerCase();if(a[h]!==void 0){const d=n.accessors[e.attributes[h]],f=us[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const g in f.attributes){const _=f.attributes[g],m=c[g];m!==void 0&&(_.normalized=m)}u(f)},o,l,en,d)})})}}class rx{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class ax{constructor(){this.name=et.KHR_MESH_QUANTIZATION}}class eu extends ir{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,g=e*l,_=g-l,m=-2*f+3*d,p=f-d,v=1-m,M=p-d+u;for(let x=0;x!==o;x++){const b=a[_+x+o],T=a[_+x+c]*h,R=a[g+x+o],C=a[g+x]*h;s[x]=v*b+M*T+m*R+p*C}return s}}const ox=new pi;class cx extends eu{interpolate_(e,t,n,i){const s=super.interpolate_(e,t,n,i);return ox.fromArray(s).normalize().toArray(s),s}}const un={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},us={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Zl={9728:Qt,9729:on,9984:rh,9985:Hr,9986:Gs,9987:qn},jl={33071:Kn,33648:jr,10497:Tn},Ja={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},qo={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ai={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},lx={CUBICSPLINE:void 0,LINEAR:js,STEP:Zs},$a={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function hx(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Mt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Jn})),r.DefaultMaterial}function Ai(r,e,t){for(const n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Wn(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ux(r,e,t){let n=!1,i=!1,s=!1;for(let l=0,h=e.length;l<h;l++){const u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){const u=e[l];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;a.push(d)}if(i){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(d)}if(s){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],d=l[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function dx(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function fx(r){let e;const t=r.extensions&&r.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Qa(t.attributes):e=r.indices+":"+Qa(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+Qa(r.targets[n]);return e}function Qa(r){let e="";const t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Zo(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function px(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const mx=new He;class gx{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new B0,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?this.textureLoader=new Hh(this.options.manager):this.textureLoader=new Pf(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Gh(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Ai(s,o,i),Wn(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){const a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){const a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),s=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,h]of a.children.entries())s(h,o.children[l])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,a){n.load(Ks.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const a=Ja[i.type],o=us[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new Zt(l,a,c))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){const o=a[0],c=Ja[i.type],l=us[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let _,m;if(f&&f!==u){const p=Math.floor(d/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let M=t.cache.get(v);M||(_=new l(o,p*f,i.count*f/h),M=new bh(_,f/h),t.cache.add(v,M)),m=new Qs(M,c,d%f/h,g)}else o===null?_=new l(i.count*c):_=new l(o,d,i.count*c),m=new Zt(_,c,g);if(i.sparse!==void 0){const p=Ja.SCALAR,v=us[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,b=new v(a[1],M,i.sparse.count*p),T=new l(a[2],x,i.sparse.count*c);o!==null&&(m=new Zt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let R=0,C=b.length;R<C;R++){const E=b[R];if(m.setX(E,T[R*c]),c>=2&&m.setY(E,T[R*c+1]),c>=3&&m.setZ(E,T[R*c+2]),c>=4&&m.setW(E,T[R*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s];let o=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){const i=this,s=this.json,a=s.textures[e],o=s.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const d=(s.samplers||{})[a.sampler]||{};return h.magFilter=Zl[d.magFilter]||on,h.minFilter=Zl[d.minFilter]||qn,h.wrapS=jl[d.wrapS]||Tn,h.wrapT=jl[d.wrapT]||Tn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Qt&&h.minFilter!==on,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const a=i.images[e],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;const d=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){const m=new Ft(_);m.needsUpdate=!0,d(m)}),t.load(Ks.resolveURL(u,s.path),g,void 0,f)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),Wn(u,a),u.userData.mimeType=a.mimeType||px(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[et.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=s.associations.get(a);a=s.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Dh,An.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Li,An.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),s&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Mt}loadMaterial(e){const t=this,n=this.json,i=this.extensions,s=n.materials[e];let a;const o={},c=s.extensions||{},l=[];if(c[et.KHR_MATERIALS_UNLIT]){const u=i[et.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,s,t))}else{const u=s.pbrMetallicRoughness||{};if(o.color=new Le(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],en),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,It)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Rt);const h=s.alphaMode||$a.OPAQUE;if(h===$a.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===$a.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Pe&&(l.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new le(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==Pe&&(l.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Pe){const u=s.emissiveFactor;o.emissive=new Le().setRGB(u[0],u[1],u[2],en)}return s.emissiveTexture!==void 0&&a!==Pe&&l.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,It)),Promise.all(l).then(function(){const u=new a(o);return s.name&&(u.name=s.name),Wn(u,s),t.associations.set(u,{materials:e}),s.extensions&&Ai(i,u,s),u})}createUniqueName(e){const t=_t.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Jl(c,o,t)})}const a=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],h=fx(l),u=i[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[et.KHR_DRACO_MESH_COMPRESSION]?d=s(l):d=Jl(new Pt,l,t),i[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const h=a[c].material===void 0?hx(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,g=h.length;f<g;f++){const _=h[f],m=a[f];let p;const v=l[f];if(m.mode===un.TRIANGLES||m.mode===un.TRIANGLE_STRIP||m.mode===un.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new Wd(_,v):new re(_,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===un.TRIANGLE_STRIP?p.geometry=Kl(p.geometry,mh):m.mode===un.TRIANGLE_FAN&&(p.geometry=Kl(p.geometry,Ho));else if(m.mode===un.LINES)p=new Ws(_,v);else if(m.mode===un.LINE_STRIP)p=new er(_,v);else if(m.mode===un.LINE_LOOP)p=new Zd(_,v);else if(m.mode===un.POINTS)p=new jd(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&dx(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),Wn(p,s),m.extensions&&Ai(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return s.extensions&&Ai(i,u[0],s),u[0];const d=new lt;s.extensions&&Ai(i,d,s),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new qt(gd.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new pc(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Wn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){const u=a[l];if(u){o.push(u);const d=new He;s!==null&&d.fromArray(s.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ac(o,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],g=i.samplers[f.sampler],_=f.target,m=_.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,v=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(g),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],g=u[2],_=u[3],m=u[4],p=[];for(let v=0,M=d.length;v<M;v++){const x=d[v],b=f[v],T=g[v],R=_[v],C=m[v];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();const E=n._createAnimationTracks(x,b,T,R,C);if(E)for(let S=0;S<E.length;S++)p.push(E[S])}return new Mf(s,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),c]).then(function(l){const h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,mx)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(s.isBone===!0?h=new Lh:l.length>1?h=new lt:l.length===1?h=l[0]:h=new Et,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(s.name&&(h.userData.name=s.name,h.name=a),Wn(h,s),s.extensions&&Ai(n,h,s),s.matrix!==void 0){const u=new He;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,s=new lt;n.name&&(s.name=i.createUniqueName(n.name)),Wn(s,n),n.extensions&&Ai(t,s,n);const a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)s.add(c[h]);const l=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof An||d instanceof Ft)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(s),s})}_createAnimationTracks(e,t,n,i,s){const a=[],o=e.name?e.name:e.uuid,c=[];ai[s.path]===ai.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(ai[s.path]){case ai.weights:l=vs;break;case ai.rotation:l=Ss;break;case ai.position:case ai.scale:l=Ms;break;default:switch(n.itemSize){case 1:l=vs;break;case 2:case 3:default:l=Ms;break}break}const h=i.interpolation!==void 0?lx[i.interpolation]:js,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){const g=new l(c[d]+"."+ai[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Zo(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Ss?cx:eu;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function _x(r,e,t){const n=e.attributes,i=new Qn;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),o.normalized){const h=Zo(us[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const o=new L,c=new L;for(let l=0,h=s.length;l<h;l++){const u=s[l];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const _=Zo(us[d.componentType]);c.multiplyScalar(_)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;const a=new Pn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function Jl(r,e,t){const n=e.attributes,i=[];function s(a,o){return t.getDependency("accessor",a).then(function(c){r.setAttribute(o,c)})}for(const a in n){const o=qo[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(e.indices!==void 0&&!r.index){const a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(a)}return rt.workingColorSpace!==en&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),Wn(r,e),_x(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?ux(r,e.targets,t):r})}const xx=["armor_primary","armor_secondary","frame_dark","visor_glow","accent_trim"];class vx{loader=new U0;cache=new Map;surfaceTextures={};setSurfaceTextures(e){this.surfaceTextures=e}async loadAll(){const e=Object.entries(Sn),t=Object.entries(ou),n=Object.entries(cu),[i,s,a,o,c]=await Promise.all([Promise.all(e.map(async([l,h])=>[l,await this.loadModelWithFallback(h,()=>this.createFallbackRobo())])),Promise.all(t.map(async([l,h])=>[l,await this.loadModelWithFallback(h,()=>this.createFallbackGun())])),Promise.all(n.map(async([l,h])=>[l,await this.loadModelWithFallback(h,()=>this.createFallbackLegs())])),this.loadModelWithFallback("models/arena-block.glb",()=>this.createFallbackBlock()),this.loadModelWithFallback("models/arena-building.glb",()=>this.createFallbackBlock())]);return{bodies:Object.fromEntries(i),guns:Object.fromEntries(s),legs:Object.fromEntries(a),obstacleBlock:o,urbanBuilding:c}}cloneWithUniqueMaterials(e){const t=e.clone(!0);return t.traverse(n=>{n instanceof re&&(Array.isArray(n.material)?n.material=n.material.map(i=>i.clone()):n.material&&(n.material=n.material.clone()))}),t}assembleRoboModel(e,t){const n=e.bodies[t.body]??e.bodies.shining,i=e.guns[t.gun]??e.guns.basic,s=e.legs[t.legs]??e.legs.standard,a=this.cloneWithUniqueMaterials(n),o=this.extractMaterialPalette(a),c=a.getObjectByName("gun_mount");if(c&&i){const d=this.cloneWithUniqueMaterials(i);c.add(d)}const l=a.getObjectByName("leg_mount_l");if(l&&s){const d=this.cloneWithUniqueMaterials(s);l.add(d)}const h=a.getObjectByName("leg_mount_r");if(h&&s){const d=this.cloneWithUniqueMaterials(s);h.add(d)}const u=t.paint??"factory";return this.applyPaintScheme(a,u,o),this.applySurfaceDetailMaps(a),a}applySurfaceDetailMaps(e){const t=this.surfaceTextures.mechaArmorMap,n=this.surfaceTextures.mechaArmorNormalMap,i=this.surfaceTextures.weaponMetalMap,s=this.surfaceTextures.weaponMetalNormalMap;e.traverse(a=>{if(!(a instanceof re)||!(a.material instanceof Mt))return;const o=a.material,c=o.name;o.envMapIntensity=Y.ENV_MAP_INTENSITY,(c==="armor_primary"||c==="armor_secondary")&&t?(o.map=t,n&&(o.normalMap=n,o.normalScale.set(Y.ARMOR_NORMAL_SCALE,Y.ARMOR_NORMAL_SCALE)),o.roughness=c==="armor_primary"?.3:.34,o.metalness=c==="armor_primary"?.62:.38,o.needsUpdate=!0):c==="frame_dark"&&i?(o.map=i,s&&(o.normalMap=s,o.normalScale.set(Y.WEAPON_NORMAL_SCALE,Y.WEAPON_NORMAL_SCALE)),o.color.multiplyScalar(1.5),o.metalness=.78,o.roughness=.34,o.needsUpdate=!0):c==="accent_trim"?(o.metalness=.85,o.roughness=.22,o.needsUpdate=!0):c==="visor_glow"&&(o.emissiveIntensity=2.1,o.roughness=.12,o.needsUpdate=!0)})}applyPaintScheme(e,t,n){const i=Ci[t]??Ci.factory;e.traverse(s=>{if(!(s instanceof re)||!(s.material instanceof Mt))return;const a=s.material,o=a.name;if(i.override)o==="armor_primary"?a.color.setHex(i.override.armor_primary):o==="armor_secondary"?a.color.setHex(i.override.armor_secondary):o==="frame_dark"?a.color.setHex(i.override.frame_dark):o==="visor_glow"?(a.color.setHex(i.override.visor_glow),a.emissive.setHex(i.override.visor_emissive)):o==="accent_trim"&&a.color.setHex(i.override.accent_trim),a.needsUpdate=!0;else if(n){const c=n.get(o);c&&(a.color.copy(c.color),a.emissive.copy(c.emissive),a.needsUpdate=!0)}})}extractMaterialPalette(e){const t=new Map;return e.traverse(n=>{if(!(n instanceof re)||!(n.material instanceof Mt))return;const i=n.material.name;!t.has(i)&&xx.includes(i)&&t.set(i,{color:n.material.color.clone(),emissive:n.material.emissive.clone()})}),t}async loadModelWithFallback(e,t){const n=this.cache.get(e);if(n)return n;try{const i=await this.loader.loadAsync(e),s=new lt;return s.add(i.scene),this.cache.set(e,s),s}catch{const i=t();return this.cache.set(e,i),i}}createFallbackRobo(){const e=new lt;e.name="root";const t=new Mt({name:"armor_primary",color:2782955,roughness:.4,metalness:.4}),n=new Mt({name:"armor_secondary",color:14870768,roughness:.4,metalness:.25}),i=new Mt({name:"visor_glow",color:3718648,emissive:959977,roughness:.25}),s=new lt;s.name="pelvis",s.position.set(0,.6,0),e.add(s);const a=new lt;a.name="torso",a.position.set(0,.08,0);const o=new re(new vt(.64,.52,.42),t);o.position.set(0,.26,0),a.add(o),s.add(a);const c=new lt;c.name="head",c.position.set(0,.56,0);const l=new re(new vt(.34,.3,.34),n);l.position.set(0,.18,0),c.add(l);const h=new re(new vt(.28,.1,.08),i);h.name="visor",h.position.set(0,.18,.17),c.add(h),a.add(c);const u=new lt;u.name="arm_l",u.position.set(-.46,.44,0),a.add(u);const d=new lt;d.name="arm_r",d.position.set(.46,.44,0);const f=new lt;f.name="gun_mount",f.position.set(0,-.3,.32),d.add(f),a.add(d);const g=new lt;g.name="backpack",g.position.set(0,.3,-.25);const _=new lt;_.name="wing_l";const m=new lt;m.name="wing_r";const p=new lt;p.name="thruster_glow",g.add(_,m,p),a.add(g);const v=new lt;v.name="leg_l",v.position.set(-.2,-.04,0);const M=new lt;M.name="leg_mount_l",M.position.set(0,-.22,0),v.add(M),s.add(v);const x=new lt;x.name="leg_r",x.position.set(.2,-.04,0);const b=new lt;return b.name="leg_mount_r",b.position.set(0,-.22,0),x.add(b),s.add(x),e}createFallbackGun(){const e=new lt,t=new re(new vt(.16,.16,.56),new Mt({name:"armor_primary",color:3718648,roughness:.35,metalness:.45}));return t.position.set(0,0,.28),e.add(t),e}createFallbackLegs(){const e=new lt,t=new re(new vt(.24,.34,.32),new Mt({name:"armor_secondary",color:13358561,roughness:.4,metalness:.3}));return t.position.set(0,-.17,.03),e.add(t),e}createFallbackBlock(){const e=new lt,t=new re(new vt(1,1,1),new Mt({color:2767186,roughness:.5,metalness:.3}));return t.position.y=.5,e.add(t),e}}function eo(r){return r.body==="rahu"?"boss_rahu":r.body==="lightning"?"sky_breaker":r.body==="beast"?"burning_fang":r.body==="bighead"?"seal_brawler":r.body==="grappler"?"juggernaut":r.body==="beauty"?"valkyrie":r.body==="flyer"?"trickster":r.body==="raider"?"rusher":r.gun==="sniper"?"sniper":"balanced"}class $l{presetId;strafeDir=1;strafeTimer=0;decisionTimer=0;seed=1337;constructor(e,t=0){this.presetId=e,this.reset(e,t)}reset(e,t=0){this.presetId=e,this.strafeDir=t%2===0?1:-1,this.strafeTimer=wt.STRAFE_SWITCH_MIN_FRAMES,this.decisionTimer=wt.DECISION_INTERVAL_FRAMES,this.seed=202501+e.length*97+t*wt.SPECTATOR_SEED_STRIDE>>>0}nextRand(){return this.seed=this.seed*1664525+1013904223>>>0,this.seed/4294967296}computeInput(e,t,n,i,s,a=[],o=Ce.OBSTACLES){const c={moveX:0,moveZ:0,jumpPressed:!1,dashPressed:!1,gunPressed:!1,gunHeld:!1,bombPressed:!1,podPressed:!1};if(e.lifeState==="knockdown"||e.lifeState==="down")return c;const l=dn[this.presetId];if(this.strafeTimer--,this.strafeTimer<=0){this.strafeDir=this.strafeDir===1?-1:1;const H=wt.STRAFE_SWITCH_MAX_FRAMES-wt.STRAFE_SWITCH_MIN_FRAMES;this.strafeTimer=wt.STRAFE_SWITCH_MIN_FRAMES+Math.floor(this.nextRand()*H)}const h=t.pos.x-e.pos.x,u=t.pos.z-e.pos.z,d=Math.max(it(h,u),De.EPSILON),f=h/d,g=u/d,_=-g*this.strafeDir,m=f*this.strafeDir;let p=0;t.lifeState==="rebirth"&&d<wt.REBIRTH_RETREAT_DISTANCE?p=-1:d>l.preferredRangeMax?p=.85:d<l.preferredRangeMin?p=-.8:p=.1;let v=f*p+_*.85,M=g*p+m*.85,x=0,b=0,T=!1,R=!1;for(const H of n){if(H.ownerId===e.id)continue;const te=H.pos.x-e.pos.x,ae=H.pos.z-e.pos.z,he=it(te,ae);he<wt.THREAT_DETECT_RADIUS&&-(te*H.vel.x+ae*H.vel.z)>0&&(x+=te/Math.max(he,De.EPSILON),b+=ae/Math.max(he,De.EPSILON),T=!0)}for(const H of i){if(H.ownerId===e.id)continue;const te=H.pos.x-e.pos.x,ae=H.pos.z-e.pos.z,he=it(te,ae),Ve=H.isGeoTrap&&H.trapState!=="flying"?H.trapTriggerRadius+wt.GEOTRAP_AVOID_MARGIN:wt.THREAT_DETECT_RADIUS+H.blastRadius*.5;he<Ve&&(x+=te/Math.max(he,De.EPSILON),b+=ae/Math.max(he,De.EPSILON),T=!0,H.isGeoTrap&&H.trapState==="armed"&&he<H.trapTriggerRadius+.65&&e.grounded&&(R=!0))}for(const H of s){if(H.ownerId===e.id)continue;const te=H.pos.x-e.pos.x,ae=H.pos.z-e.pos.z,he=it(te,ae);he<wt.THREAT_DETECT_RADIUS&&(x+=te/Math.max(he,De.EPSILON),b+=ae/Math.max(he,De.EPSILON),T=!0)}for(const H of a){if(H.ownerId===e.id)continue;const te=H.pos.x-e.pos.x,ae=H.pos.z-e.pos.z,he=it(te,ae);H.shape==="shockwave"&&he<H.radius+wt.SHOCKWAVE_JUMP_MARGIN?(R=!0,x+=te/Math.max(he,De.EPSILON),b+=ae/Math.max(he,De.EPSILON),T=!0):H.shape==="wall"&&he<H.halfWidth+wt.WALL_AVOID_MARGIN&&(x+=te/Math.max(he,De.EPSILON),b+=ae/Math.max(he,De.EPSILON),T=!0)}if(R&&e.grounded&&(c.jumpPressed=!0),T){const H=Math.max(it(x,b),De.EPSILON),te=x/H,ae=b/H;v=-te*.65+-ae*this.strafeDir*.85,M=-ae*.65+te*this.strafeDir*.85}const C=it(v,M);C>De.EPSILON&&(v/=C,M/=C);const E=e.pos.x+v*wt.OBSTACLE_AVOID_DISTANCE,S=e.pos.z+M*wt.OBSTACLE_AVOID_DISTANCE,I=eh(E,S,.45,o);if(I&&e.pos.y<I.height){const H=e.pos.x-I.x,te=e.pos.z-I.z,ae=Math.max(it(H,te),De.EPSILON);v=v*.4+H/ae*.9,M=M*.4+te/ae*.9;const he=Math.max(it(v,M),De.EPSILON);v/=he,M/=he,e.grounded&&this.decisionTimer<=1&&this.nextRand()<wt.OBSTACLE_JUMP_CHANCE&&(c.jumpPressed=!0)}if(c.moveX=v,c.moveZ=M,this.decisionTimer--,this.decisionTimer>0||(this.decisionTimer=wt.DECISION_INTERVAL_FRAMES,T&&this.nextRand()<l.evadeSkill&&(e.grounded?c.jumpPressed=!0:e.dashCooldown<=0&&this.nextRand()<wt.DASH_EVADE_CHANCE&&(c.dashPressed=!0)),t.lifeState==="down"||t.lifeState==="rebirth"))return c;const B=lu(e.pos.x,e.pos.z,t.pos.x,t.pos.z,o),U=Rn[e.loadout.pod];let V=0;for(const H of s)H.ownerId===e.id&&V++;if(e.podCooldown<=0&&V<U.maxActive&&d>=wt.POD_MIN_RANGE&&this.nextRand()<l.aggression*.52)return c.podPressed=!0,c;if(e.bombCooldown<=0&&d>=wt.BOMB_MIN_RANGE&&d<=wt.BOMB_MAX_RANGE&&this.nextRand()<(B?l.aggression*.9:l.aggression*.45))return c.bombPressed=!0,c;const j=e.pos.y>=1.2||t.pos.y>=1.2,W=Math.sin(e.facingYaw),J=Math.cos(e.facingYaw),k=W*f+J*g;return e.gunCooldown<=0&&(!B||j)&&k>=wt.GUN_CONE_COS&&this.nextRand()<l.aggression?(c.gunPressed=!0,c.gunHeld=!0,c):(e.grounded&&B&&this.nextRand()<.28?c.jumpPressed=!0:!e.grounded&&e.dashCooldown<=0&&this.nextRand()<.22&&(c.dashPressed=!0),c)}}class Sx{robos;guns=[];bombs=[];pods=[];blasts=[];dashGhosts=[];tickCount=0;remainingTicks=De.MATCH_DURATION_SECONDS*De.FIXED_HZ;winner=null;arenaId=as;obstacles=Cn[as].obstacles;events={cameraShake:0,muzzleFlashOwner:[],vfx:[]};nextEntityId=1;constructor(e,t,n=as){this.arenaId=n,this.obstacles=Cn[n].obstacles,this.robos=[this.createRobo(0,e,-7.5,Ce.SPAWN_OFFSET_Z,Math.PI*.5),this.createRobo(1,t,Ce.SPAWN_OFFSET_X,Ce.SPAWN_OFFSET_Z,-Math.PI*.5)]}reset(e,t,n=this.arenaId){this.arenaId=n,this.obstacles=Cn[n].obstacles,this.robos=[this.createRobo(0,e,-7.5,Ce.SPAWN_OFFSET_Z,Math.PI*.5),this.createRobo(1,t,Ce.SPAWN_OFFSET_X,Ce.SPAWN_OFFSET_Z,-Math.PI*.5)],this.guns=[],this.bombs=[],this.pods=[],this.blasts=[],this.dashGhosts=[],this.tickCount=0,this.remainingTicks=De.MATCH_DURATION_SECONDS*De.FIXED_HZ,this.winner=null,this.nextEntityId=1,this.events={cameraShake:0,muzzleFlashOwner:[],vfx:[]}}createRobo(e,t,n,i,s){const a=Ot[t.body];return{id:e,name:a.name,loadout:{...t},pos:{x:n,y:Ce.FLOOR_Y,z:i},vel:{x:0,y:0,z:0},facingYaw:s,grounded:!0,onObstacle:!1,hp:a.maxHp,maxHp:a.maxHp,downGauge:0,downThreshold:a.downThreshold,ticksSinceHit:0,lifeState:"active",stateTimer:0,hitFlashFrames:0,freezeFrames:0,landingLagFrames:0,airJumpsUsed:0,airDashesUsed:0,dashPhase:"none",dashPhaseTimer:0,dashCooldown:0,dashDirX:Math.sin(s),dashDirZ:Math.cos(s),actionKind:"none",actionStartup:0,actionRecovery:0,gunBurstRemaining:0,gunBurstTimer:0,gunCooldown:0,bombCooldown:0,podCooldown:0,recoilAmount:0,moveCycle:0,knockdownSpin:0,tiltX:0,tiltZ:0}}step(e,t){if(this.events={cameraShake:0,muzzleFlashOwner:[],vfx:[]},this.winner!==null){this.updateVisualTimersOnly();return}this.tickCount++,this.remainingTicks>0&&this.remainingTicks--,this.stepRobo(this.robos[0],this.robos[1],e),this.stepRobo(this.robos[1],this.robos[0],t),this.resolveRoboVsRobo(),this.stepGuns(),this.stepBombs(),this.stepPods(),this.stepBlasts(),this.stepDashGhosts(),this.checkMatchEnd()}updateVisualTimersOnly(){this.stepBlasts(),this.stepDashGhosts();for(const e of this.robos)e.hitFlashFrames>0&&e.hitFlashFrames--,e.recoilAmount*=Y.RECOIL_DECAY}stepRobo(e,t,n){const i=De.FIXED_DT,s=Ot[e.loadout.body],a=wn[e.loadout.legs],o=fn[e.loadout.gun],c=Xn[e.loadout.bomb],l=Rn[e.loadout.pod];if(e.hitFlashFrames>0&&e.hitFlashFrames--,e.freezeFrames>0&&e.freezeFrames--,e.landingLagFrames>0&&e.landingLagFrames--,e.dashCooldown>0&&e.dashCooldown--,e.gunCooldown>0&&e.gunCooldown--,e.bombCooldown>0&&e.bombCooldown--,e.podCooldown>0&&e.podCooldown--,e.recoilAmount*=Y.RECOIL_DECAY,e.ticksSinceHit++,e.lifeState==="active"&&e.ticksSinceHit>=$e.DOWN_DECAY_DELAY_FRAMES&&e.downGauge>0&&(e.downGauge=Math.max(0,e.downGauge-$e.DOWN_DECAY_PER_TICK)),e.lifeState==="knockdown"){this.stepKnockdownRobo(e);return}if(e.lifeState==="down"){e.vel.x*=Je.KNOCKBACK_DAMPING_GROUND,e.vel.z*=Je.KNOCKBACK_DAMPING_GROUND,e.vel.y-=Je.GRAVITY_FALL*i;const k=e.pos.y;e.pos.x+=e.vel.x*i,e.pos.y+=e.vel.y*i,e.pos.z+=e.vel.z*i;const H=ua(e.pos,e.vel,k,Je.ROBO_RADIUS*s.hitboxScale,this.obstacles);e.grounded=H.grounded,e.onObstacle=H.onObstacle,e.stateTimer--,e.stateTimer<=0&&this.enterRebirth(e,t);return}e.lifeState==="rebirth"&&(e.stateTimer--,e.stateTimer<=0&&(e.lifeState="active"));const h=t.pos.x-e.pos.x,u=t.pos.z-e.pos.z;it(h,u)>De.EPSILON&&(e.facingYaw=Math.atan2(h,u));let d=n.moveX,f=n.moveZ;const g=it(d,f);g>1&&(d/=g,f/=g);const _=e.freezeFrames>0?$e.FREEZE_SLOW_FACTOR:1,m=s.moveSpeed*a.speedMult*_;e.actionStartup>0?(e.actionStartup--,e.actionStartup===0&&this.executeWeaponAction(e,t)):e.actionRecovery>0&&(e.actionRecovery--,e.actionRecovery===0&&(e.actionKind="none")),e.gunBurstRemaining>0&&(e.gunBurstTimer--,e.gunBurstTimer<=0&&(this.spawnGunShot(e,t),e.gunBurstRemaining--,e.gunBurstTimer=o.burstIntervalFrames));const p=e.dashPhase==="none"&&e.landingLagFrames<=0;if(n.jumpPressed&&p&&(e.grounded?(e.vel.y=s.jumpVelocity*a.jumpMult,e.grounded=!1,e.onObstacle=!1,this.events.vfx.push({kind:"jump",pos:{...e.pos},dir:{x:0,y:1,z:0},color:s.accentColor,scale:1})):e.airJumpsUsed<s.maxAirJumps?(e.vel.y=s.airJumpVelocity*a.jumpMult,e.airJumpsUsed++,this.events.vfx.push({kind:"jump",pos:{...e.pos},dir:{x:0,y:1,z:0},color:s.accentColor,scale:.85})):e.airDashesUsed<s.maxAirDashes&&e.dashCooldown<=0&&this.startAirDash(e,d,f)),n.dashPressed&&e.dashPhase==="none"&&e.dashCooldown<=0&&e.airDashesUsed<s.maxAirDashes&&(e.grounded&&(e.pos.y+=Je.GROUND_AIR_DASH_MIN_Y,e.vel.y=Je.GROUND_DASH_POP_Y,e.grounded=!1,e.onObstacle=!1),this.startAirDash(e,d,f)),e.actionStartup===0&&e.actionRecovery===0&&e.dashPhase!=="startup"&&(n.bombPressed&&e.bombCooldown<=0?(e.actionKind="bomb",e.actionStartup=c.startupFrames,e.actionRecovery=c.recoveryFrames,e.bombCooldown=c.cooldownFrames):n.podPressed&&e.podCooldown<=0&&this.countActivePods(e.id)<l.maxActive?(e.actionKind="pod",e.actionStartup=l.startupFrames,e.actionRecovery=l.recoveryFrames,e.podCooldown=l.cooldownFrames):(n.gunPressed||n.gunHeld)&&e.gunCooldown<=0&&e.gunBurstRemaining===0&&(e.actionKind="gun",e.actionStartup=o.startupFrames,e.actionRecovery=o.recoveryFrames,e.gunCooldown=o.cooldownFrames)),e.dashPhase!=="none"){if(e.dashPhaseTimer--,e.dashPhase==="startup"){if(e.vel.x*=.85,e.vel.z*=.85,e.vel.y*=.5,e.dashPhaseTimer<=0){e.dashPhase="active",e.dashPhaseTimer=Math.max(1,Math.round(s.dashActiveFrames*a.dashDurationMult));const k=s.dashSpeed*a.dashSpeedMult*_;e.vel.x=e.dashDirX*k,e.vel.z=e.dashDirZ*k,e.vel.y=Math.max(0,e.vel.y*.25),this.events.vfx.push({kind:"dash",pos:{x:e.pos.x,y:e.pos.y+Je.ROBO_HEIGHT*.55,z:e.pos.z},dir:{x:e.dashDirX,y:0,z:e.dashDirZ},color:s.accentColor,scale:1.1})}}else if(e.dashPhase==="active"){if(s.dashTurnRateRadPerTick>0&&g>De.EPSILON){const H=_i({x:e.dashDirX,y:0,z:e.dashDirZ},{x:d/g,y:0,z:f/g},s.dashTurnRateRadPerTick),te=Math.max(it(H.x,H.z),De.EPSILON);e.dashDirX=H.x/te,e.dashDirZ=H.z/te}const k=s.dashSpeed*a.dashSpeedMult*_;e.vel.x=e.dashDirX*k,e.vel.z=e.dashDirZ*k,this.tickCount%2===0&&this.dashGhosts.push({id:this.nextEntityId++,ownerId:e.id,pos:{...e.pos},yaw:e.facingYaw,remainingFrames:Y.DASH_TRAIL_LIFE,totalFrames:Y.DASH_TRAIL_LIFE,color:s.accentColor}),e.dashPhaseTimer<=0&&(e.dashPhase="recovery",e.dashPhaseTimer=s.dashRecoveryFrames)}else if(e.dashPhase==="recovery"&&(e.vel.x*=.86,e.vel.z*=.86,e.dashPhaseTimer<=0)){e.dashPhase="none";const k=Math.max(1,Math.round(s.dashCooldownFrames*a.dashCooldownMult));e.dashCooldown=e.airDashesUsed<s.maxAirDashes?0:k}}else{const k=(e.grounded?s.groundAccel*a.groundAccelMult:s.airAccel*a.airAccelMult)*_,H=e.grounded?s.groundFriction*a.groundFrictionMult:s.airFriction;if(g>De.EPSILON){const te=d*m,ae=f*m,he=te-e.vel.x,Ve=ae-e.vel.z,K=it(he,Ve),ie=k*i;K<=ie?(e.vel.x=te,e.vel.z=ae):(e.vel.x+=he/K*ie,e.vel.z+=Ve/K*ie)}else{const te=it(e.vel.x,e.vel.z),ae=H*i;if(te<=ae)e.vel.x=0,e.vel.z=0;else{const he=(te-ae)/te;e.vel.x*=he,e.vel.z*=he}}}if(!e.grounded){let k=e.vel.y>0?Je.GRAVITY_RISE*a.riseGravityMult:Je.GRAVITY_FALL*s.fallGravityMult*a.fallGravityMult;e.dashPhase==="active"&&(k*=Je.GRAVITY_DASH_SCALE),e.vel.y=Math.max(-26,e.vel.y-k*i)}const M=e.grounded,x=e.pos.y,b=e.vel.y;e.pos.x+=e.vel.x*i,e.pos.y+=e.vel.y*i,e.pos.z+=e.vel.z*i;const T=ua(e.pos,e.vel,x,Je.ROBO_RADIUS*s.hitboxScale,this.obstacles);if(e.grounded=T.grounded,e.onObstacle=T.onObstacle,e.grounded&&!M){e.airJumpsUsed=0,e.airDashesUsed=0;const k=Math.max(1,Math.round(s.dashCooldownFrames*a.dashCooldownMult));if((e.dashPhase==="active"||e.dashPhase==="recovery")&&(e.dashPhase="none",e.dashCooldown=Math.max(e.dashCooldown,k)),e.landingLagFrames=Math.max(1,Math.round(Je.LANDING_LAG_FRAMES*a.landingLagMult)),b<=-4.5){const H=Ge(Math.abs(b)/14,.75,1.35);this.events.vfx.push({kind:"land",pos:{...e.pos},dir:{x:0,y:1,z:0},color:s.accentColor,scale:H})}}const R=it(e.vel.x,e.vel.z);e.grounded&&R>.4&&(e.moveCycle+=R*Y.BOB_SPEED*i*10);const C=e.dashPhase==="active"?Y.TILT_DASH_RAD:Y.TILT_MOVE_RAD,E=Ge(R/Math.max(s.moveSpeed,1),0,1.4),S=Math.sin(e.facingYaw),I=Math.cos(e.facingYaw),B=Math.cos(e.facingYaw),U=-Math.sin(e.facingYaw),V=(e.vel.x*S+e.vel.z*I)/Math.max(s.moveSpeed,1),j=(e.vel.x*B+e.vel.z*U)/Math.max(s.moveSpeed,1),W=Ge(V,-1,1)*C*Math.min(1,E+.2),J=-Ge(j,-1,1)*C*Math.min(1,E+.2);e.tiltX+=(W-e.tiltX)*.22,e.tiltZ+=(J-e.tiltZ)*.22}stepKnockdownRobo(e){const t=De.FIXED_DT,n=Ot[e.loadout.body];e.vel.y=Math.max(-26,e.vel.y-Je.GRAVITY_FALL*t),e.vel.x*=e.grounded?Je.KNOCKBACK_DAMPING_GROUND:Je.KNOCKBACK_DAMPING_AIR,e.vel.z*=e.grounded?Je.KNOCKBACK_DAMPING_GROUND:Je.KNOCKBACK_DAMPING_AIR;const i=e.pos.y,s=e.vel.y;e.pos.x+=e.vel.x*t,e.pos.y+=e.vel.y*t,e.pos.z+=e.vel.z*t;const a=ua(e.pos,e.vel,i,Je.ROBO_RADIUS*n.hitboxScale,this.obstacles);e.grounded=a.grounded,e.onObstacle=a.onObstacle,a.grounded&&s<-3.5&&e.stateTimer<$e.KNOCKDOWN_MIN_FRAMES&&(e.vel.y=-s*Je.KNOCKBACK_BOUNCE_Y,e.grounded=!1),e.stateTimer++,e.knockdownSpin+=.24,(e.grounded&&e.stateTimer>=$e.KNOCKDOWN_MIN_FRAMES||e.stateTimer>=$e.KNOCKDOWN_MAX_FRAMES)&&(e.lifeState="down",e.stateTimer=$e.DOWN_FRAMES,e.vel.y=0)}enterRebirth(e,t){e.lifeState="rebirth",e.stateTimer=$e.REBIRTH_INVULN_FRAMES,e.downGauge=0,e.freezeFrames=0,e.knockdownSpin=0,e.dashPhase="none",e.actionKind="none",e.actionStartup=0,e.actionRecovery=0,e.gunBurstRemaining=0,this.events.vfx.push({kind:"rebirth",pos:{...e.pos},color:Ue.REBIRTH_WAVE_COLOR,scale:1.5});const n=t.pos.x-e.pos.x,i=t.pos.z-e.pos.z,s=it(n,i);if(s<$e.REBIRTH_PUSH_RADIUS&&t.lifeState==="active"){const a=s>De.EPSILON?n/s:Math.sin(e.facingYaw),o=s>De.EPSILON?i/s:Math.cos(e.facingYaw);t.vel.x=a*$e.REBIRTH_PUSH_SPEED,t.vel.z=o*$e.REBIRTH_PUSH_SPEED,t.vel.y=Math.max(t.vel.y,$e.REBIRTH_PUSH_UP),t.grounded=!1}}startAirDash(e,t,n){const i=Ot[e.loadout.body],s=it(t,n);s>De.EPSILON?(e.dashDirX=t/s,e.dashDirZ=n/s):(e.dashDirX=Math.sin(e.facingYaw),e.dashDirZ=Math.cos(e.facingYaw)),e.airDashesUsed++,e.dashPhase="startup",e.dashPhaseTimer=i.dashStartupFrames,e.actionStartup=0,e.actionRecovery=0,e.actionKind="none"}executeWeaponAction(e,t){if(e.actionKind==="gun"){const n=fn[e.loadout.gun];this.spawnGunShot(e,t),e.gunBurstRemaining=Math.max(0,n.burstCount-1),e.gunBurstTimer=n.burstIntervalFrames}else e.actionKind==="bomb"?this.spawnBombs(e,t):e.actionKind==="pod"&&this.spawnPod(e,t)}spawnGunShot(e,t){const n=fn[e.loadout.gun],i=wn[e.loadout.legs],s=Math.sin(e.facingYaw),a=Math.cos(e.facingYaw),o=a,c=-s,l={x:e.pos.x+s*$e.MUZZLE_OFFSET_FORWARD+o*$e.MUZZLE_OFFSET_RIGHT,y:e.pos.y+$e.MUZZLE_OFFSET_Y,z:e.pos.z+a*$e.MUZZLE_OFFSET_FORWARD+c*$e.MUZZLE_OFFSET_RIGHT},h={x:t.pos.x,y:t.pos.y+Je.ROBO_HEIGHT*.55,z:t.pos.z},u=Gt({x:h.x-l.x,y:h.y-l.y+(n.arcGravity>0?.14:0),z:h.z-l.z}),d=n.burstCount-e.gunBurstRemaining,f=n.spreadRad>0?(d%3-1)*n.spreadRad:0;for(let _=0;_<n.pelletsPerShot&&!(this.guns.length>=$e.MAX_ACTIVE_PROJECTILES);_++){const m=n.pelletsPerShot===1?0:_/(n.pelletsPerShot-1)-.5,p=f+m*n.pelletFanRad*2,v=Math.cos(p),M=Math.sin(p),x=Gt({x:u.x*v-u.z*M,y:u.y,z:u.x*M+u.z*v});this.guns.push({id:this.nextEntityId++,ownerId:e.id,kind:n.projectileKind,pos:{...l},vel:{x:x.x*n.projectileSpeed,y:x.y*n.projectileSpeed,z:x.z*n.projectileSpeed},speed:n.projectileSpeed,radius:n.projectileRadius,arcGravity:n.arcGravity,ttl:n.ttlFrames,maxTurnRateRadPerTick:n.maxTurnRateRadPerTick,damage:n.damage,downPower:n.downPower,knockbackSpeed:n.knockbackSpeed,knockbackUp:n.knockbackUp,instantKnockdown:n.instantKnockdown,color:n.color})}const g=n.recoilImpulse*i.recoilMult;e.vel.x-=u.x*g,e.vel.z-=u.z*g,e.recoilAmount=1,this.events.muzzleFlashOwner.push(e.id)}spawnBombs(e,t){const n=Xn[e.loadout.bomb],i={x:e.pos.x,y:e.pos.y+$e.BOMB_SPAWN_Y,z:e.pos.z},s=t.pos.x-i.x,a=t.pos.z-i.z,o=Math.max(it(s,a),De.EPSILON),c=Math.atan2(s,a),l=2*n.launchArcY/Math.max(n.gravity,1),h=Ge(o/Math.max(l,.35),n.launchSpeed*.65,n.launchSpeed*1.15);for(let u=0;u<n.count;u++){const d=n.count===1?0:u/(n.count-1)-.5,f=c+d*n.fanAngleRad*2;this.bombs.push({id:this.nextEntityId++,ownerId:e.id,pos:{...i},vel:{x:Math.sin(f)*h,y:n.launchArcY,z:Math.cos(f)*h},gravity:n.gravity,radius:n.projectileRadius,flightFrames:0,maxFlightFrames:n.maxFlightFrames,blastShape:n.blastShape,shockwaveHeight:n.shockwaveHeight,blastRadius:n.blastRadius,blastDurationFrames:n.blastDurationFrames,isGeoTrap:n.isGeoTrap,trapState:"flying",trapTimer:n.trapArmFrames,trapLifeFrames:n.trapLifeFrames,trapTriggerRadius:n.trapTriggerRadius,damage:n.damage,downPower:n.downPower,knockbackSpeed:n.knockbackSpeed,knockbackUp:n.knockbackUp,instantKnockdown:n.instantKnockdown,appliesFreeze:n.appliesFreeze,color:n.color})}}spawnPod(e,t){const n=Rn[e.loadout.pod],i=Math.sin(e.facingYaw),s=Math.cos(e.facingYaw),a=s,o=-i,c=this.countActivePods(e.id),l=Math.min(n.spawnCount,Math.max(1,n.maxActive-c));for(let h=0;h<l;h++){const u=l>1?h%2===0?1:-1:c%2===0?1:-1,d=n.behavior==="twin"?$e.TWIN_POD_LATERAL_SPREAD:.45,f={x:e.pos.x+a*.55*u,y:e.pos.y+$e.POD_SPAWN_Y,z:e.pos.z+o*.55*u},g=t.pos.x-f.x,_=t.pos.z-f.z,m=Math.atan2(g,_);this.pods.push({id:this.nextEntityId++,ownerId:e.id,behavior:n.behavior,phase:"launching",pos:f,vel:{x:(i*.78+a*d*u)*n.launchSpeed,y:n.launchUp,z:(s*.78+o*d*u)*n.launchSpeed},yaw:m,phaseTimer:n.armFrames,lifeTimer:n.lifeFrames,moveSpeed:n.moveSpeed,turnRateRadPerTick:n.turnRateRadPerTick,bounceVelocityY:n.bounceVelocityY,triggerRadius:n.triggerRadius,podRadius:n.podRadius,blastRadius:n.blastRadius,blastDurationFrames:n.blastDurationFrames,wallWidth:n.wallWidth,wallHeight:n.wallHeight,wallDurationFrames:n.wallDurationFrames,pulseIntervalFrames:n.pulseIntervalFrames,pulsesRemaining:n.pulseCount,pulseTimer:Math.max(10,Math.floor(n.pulseIntervalFrames*.5)),pulseSpeed:n.pulseSpeed,damage:n.damage,downPower:n.downPower,knockbackSpeed:n.knockbackSpeed,knockbackUp:n.knockbackUp,color:n.color})}}countActivePods(e){let t=0;for(const n of this.pods)n.ownerId===e&&t++;return t}resolveRoboVsRobo(){const e=this.robos[0],t=this.robos[1];if(e.lifeState==="down"||t.lifeState==="down")return;const n=Je.ROBO_RADIUS*(Ot[e.loadout.body].hitboxScale+Ot[t.loadout.body].hitboxScale),i=t.pos.x-e.pos.x,s=t.pos.z-e.pos.z;if(Math.abs(t.pos.y-e.pos.y)>Je.ROBO_HEIGHT)return;const o=it(i,s);if(o<n&&o>De.EPSILON){const c=(n-o)*Je.ROBO_PUSH_STRENGTH,l=i/o,h=s/o;e.pos.x-=l*c,e.pos.z-=h*c,t.pos.x+=l*c,t.pos.z+=h*c}}stepGuns(){const e=De.FIXED_DT,t=[];for(const n of this.guns){if(n.ttl--,n.ttl<=0)continue;const i=this.robos[n.ownerId===0?1:0];if(n.maxTurnRateRadPerTick>0&&i.lifeState!=="down")if(n.arcGravity>0){const o=Gt({x:n.vel.x,y:0,z:n.vel.z}),c=Gt({x:i.pos.x-n.pos.x,y:0,z:i.pos.z-n.pos.z}),l=Math.max(it(n.vel.x,n.vel.z),De.EPSILON),h=_i(o,c,n.maxTurnRateRadPerTick);n.vel.x=h.x*l,n.vel.z=h.z*l}else{const o=Gt({x:i.pos.x-n.pos.x,y:i.pos.y+Je.ROBO_HEIGHT*.55-n.pos.y,z:i.pos.z-n.pos.z}),c=_i(n.vel,o,n.maxTurnRateRadPerTick);n.vel.x=c.x*n.speed,n.vel.y=c.y*n.speed,n.vel.z=c.z*n.speed}if(n.arcGravity>0&&(n.vel.y-=n.arcGravity*e),n.pos.x+=n.vel.x*e,n.pos.y+=n.vel.y*e,n.pos.z+=n.vel.z*e,n.pos.y<=Ce.FLOOR_Y+n.radius||Tc(n.pos,n.radius))continue;let s=!1;for(const o of this.obstacles)if(bs(n.pos,n.radius,o)){s=!0;break}if(s)continue;let a=!1;for(const o of this.blasts)if(!(o.shape!=="wall"||o.ownerId===n.ownerId)&&this.pointInsideWallBlast(n.pos,n.radius,o)){a=!0,this.events.vfx.push({kind:"hit",pos:{...n.pos},color:o.color,scale:.65});break}if(!a){if(this.checkProjectileHitRobo(n.pos,n.radius,i)){const o=Gt({x:n.vel.x,y:0,z:n.vel.z});this.applyHit(i,n.damage,n.downPower,o.x*n.knockbackSpeed,n.knockbackUp,o.z*n.knockbackSpeed,n.instantKnockdown,!1);continue}t.push(n)}}this.guns=t}stepBombs(){const e=De.FIXED_DT,t=[];for(const n of this.bombs){const i=this.robos[n.ownerId===0?1:0];if(n.isGeoTrap&&n.trapState!=="flying"){n.trapTimer--;let h=!1;if(n.trapState==="arming"?n.trapTimer<=0&&(n.trapState="armed",n.trapTimer=n.trapLifeFrames):(it(i.pos.x-n.pos.x,i.pos.z-n.pos.z)<=n.trapTriggerRadius&&i.pos.y<2.2&&i.lifeState!=="down"&&i.lifeState!=="rebirth"||n.trapTimer<=0)&&(h=!0),h){this.spawnBlast({ownerId:n.ownerId,shape:"sphere",pos:{...n.pos},yaw:0,radius:n.blastRadius,halfWidth:0,height:0,totalFrames:n.blastDurationFrames,damage:n.damage,downPower:n.downPower,knockbackSpeed:n.knockbackSpeed,knockbackUp:n.knockbackUp,instantKnockdown:n.instantKnockdown,appliesFreeze:n.appliesFreeze,color:n.color});continue}t.push(n);continue}n.flightFrames++,n.vel.y-=n.gravity*e,n.pos.x+=n.vel.x*e,n.pos.y+=n.vel.y*e,n.pos.z+=n.vel.z*e;const s=this.checkProjectileHitRobo(n.pos,n.radius,i),a=n.pos.y<=Ce.FLOOR_Y+n.radius,o=Tc(n.pos,n.radius);let c=!1;for(const h of this.obstacles)if(bs(n.pos,n.radius,h)){c=!0;break}if(n.isGeoTrap&&!s&&(a||c||o||n.flightFrames>=n.maxFlightFrames)){n.pos.x=Ge(n.pos.x,-12+.5,Ce.HALF_WIDTH-.5),n.pos.z=Ge(n.pos.z,-12+.5,Ce.HALF_DEPTH-.5),n.pos.y=Ce.FLOOR_Y+n.radius*.6,n.vel.x=0,n.vel.y=0,n.vel.z=0,n.trapState="arming",t.push(n);continue}if(n.flightFrames>=n.maxFlightFrames||a||o||s||c){const h={x:Ge(n.pos.x,-11.7,Ce.HALF_WIDTH-.3),y:n.blastShape==="shockwave"?Ce.FLOOR_Y:Math.max(Ce.FLOOR_Y+.2,n.pos.y),z:Ge(n.pos.z,-11.7,Ce.HALF_DEPTH-.3)};this.spawnBlast({ownerId:n.ownerId,shape:n.blastShape,pos:h,yaw:0,radius:n.blastRadius,halfWidth:0,height:n.shockwaveHeight,totalFrames:n.blastDurationFrames,damage:n.damage,downPower:n.downPower,knockbackSpeed:n.knockbackSpeed,knockbackUp:n.knockbackUp,instantKnockdown:n.instantKnockdown,appliesFreeze:n.appliesFreeze,color:n.color});continue}t.push(n)}this.bombs=t}stepPods(){const e=De.FIXED_DT,t=[];for(const n of this.pods){n.lifeTimer--;const i=this.robos[n.ownerId===0?1:0];let s=n.lifeTimer<=0;if(n.phase==="launching")n.phaseTimer--,n.vel.y-=Je.GRAVITY_RISE*.45*e,n.pos.x+=n.vel.x*e,n.pos.y+=n.vel.y*e,n.pos.z+=n.vel.z*e,n.pos.x=Ge(n.pos.x,-12+n.podRadius,Ce.HALF_WIDTH-n.podRadius),n.pos.z=Ge(n.pos.z,-12+n.podRadius,Ce.HALF_DEPTH-n.podRadius),n.pos.y<Ce.FLOOR_Y+n.podRadius&&(n.pos.y=Ce.FLOOR_Y+n.podRadius,n.vel.y=0),n.phaseTimer<=0&&(n.phase="active");else{const a={x:i.pos.x,y:n.behavior==="spider"||n.behavior==="dolphin"?Ce.FLOOR_Y+n.podRadius:i.pos.y+Je.ROBO_HEIGHT*.5,z:i.pos.z},o={x:a.x-n.pos.x,y:a.y-n.pos.y,z:a.z-n.pos.z},c=io(o);if(n.behavior==="seeker"||n.behavior==="twin"){const l=io(n.vel)>De.EPSILON?n.vel:o,h=_i(l,o,n.turnRateRadPerTick);n.vel.x=h.x*n.moveSpeed,n.vel.y=h.y*n.moveSpeed,n.vel.z=h.z*n.moveSpeed,n.pos.x+=n.vel.x*e,n.pos.y=Ge(n.pos.y+n.vel.y*e,Ce.FLOOR_Y+n.podRadius,Ce.WALL_HEIGHT-.5),n.pos.z+=n.vel.z*e,n.yaw=Math.atan2(n.vel.x,n.vel.z);for(const u of this.obstacles)bs(n.pos,n.podRadius,u)&&(n.pos.y=Math.min(Ce.WALL_HEIGHT-.5,n.pos.y+.14));c<=n.triggerRadius&&i.lifeState!=="down"&&(s=!0)}else if(n.behavior==="spider"){n.pos.y>Ce.FLOOR_Y+n.podRadius?(n.vel.y-=Je.GRAVITY_FALL*e,n.pos.y=Math.max(Ce.FLOOR_Y+n.podRadius,n.pos.y+n.vel.y*e)):n.vel.y=0;const l=Gt({x:n.vel.x,y:0,z:n.vel.z}),h=Gt({x:o.x,y:0,z:o.z}),u=_i(l,h,n.turnRateRadPerTick);n.vel.x=u.x*n.moveSpeed,n.vel.z=u.z*n.moveSpeed,n.pos.x+=n.vel.x*e,n.pos.z+=n.vel.z*e,n.yaw=Math.atan2(n.vel.x,n.vel.z);for(const d of this.obstacles)if(bs(n.pos,n.podRadius,d)){const f=n.pos.x-d.x,g=n.pos.z-d.z,_=Math.max(it(f,g),De.EPSILON);n.pos.x+=f/_*.15,n.pos.z+=g/_*.15}it(o.x,o.z)<=n.triggerRadius&&i.pos.y<1.8&&i.lifeState!=="down"&&(s=!0)}else if(n.behavior==="dolphin"){n.vel.y-=$e.DOLPHIN_GRAVITY*e;const l=it(n.vel.x,n.vel.z)>De.EPSILON?Gt({x:n.vel.x,y:0,z:n.vel.z}):Gt({x:o.x,y:0,z:o.z}),h=Gt({x:o.x,y:0,z:o.z}),u=_i(l,h,n.turnRateRadPerTick);n.vel.x=u.x*n.moveSpeed,n.vel.z=u.z*n.moveSpeed,n.pos.x+=n.vel.x*e,n.pos.y+=n.vel.y*e,n.pos.z+=n.vel.z*e,n.yaw=Math.atan2(n.vel.x,n.vel.z),n.pos.y<=Ce.FLOOR_Y+n.podRadius&&(n.pos.y=Ce.FLOOR_Y+n.podRadius,n.vel.y=n.bounceVelocityY);for(const d of this.obstacles)bs(n.pos,n.podRadius,d)&&(n.vel.y=Math.max(n.vel.y,n.bounceVelocityY*.85));c<=n.triggerRadius&&i.lifeState!=="down"&&(s=!0)}else if(n.behavior==="wall"){const l=it(n.vel.x,n.vel.z)>De.EPSILON?Gt({x:n.vel.x,y:0,z:n.vel.z}):Gt({x:o.x,y:0,z:o.z}),h=Gt({x:o.x,y:0,z:o.z}),u=_i(l,h,n.turnRateRadPerTick);n.vel.x=u.x*n.moveSpeed,n.vel.z=u.z*n.moveSpeed,n.pos.x+=n.vel.x*e,n.pos.z+=n.vel.z*e,n.pos.y=Math.max(Ce.FLOOR_Y+n.podRadius,n.pos.y-Je.GRAVITY_RISE*.25*e),n.yaw=Math.atan2(o.x,o.z),(it(o.x,o.z)<=n.triggerRadius||n.lifeTimer<=1)&&(s=!0)}else if(n.behavior==="satellite"){if(n.vel.x*=.92,n.vel.y*=.92,n.vel.z*=.92,n.pos.x+=n.vel.x*e,n.pos.y=Ge(n.pos.y+n.vel.y*e,1.4,Ce.WALL_HEIGHT-.8),n.pos.z+=n.vel.z*e,n.yaw+=.08,n.pulseTimer--,n.pulseTimer<=0&&n.pulsesRemaining>0&&i.lifeState!=="down"){n.pulsesRemaining--,n.pulseTimer=n.pulseIntervalFrames;const l=Gt(o);this.guns.push({id:this.nextEntityId++,ownerId:n.ownerId,kind:"bolt",pos:{...n.pos},vel:{x:l.x*n.pulseSpeed,y:l.y*n.pulseSpeed,z:l.z*n.pulseSpeed},speed:n.pulseSpeed,radius:.22,arcGravity:0,ttl:56,maxTurnRateRadPerTick:.045,damage:n.damage,downPower:n.downPower,knockbackSpeed:n.knockbackSpeed,knockbackUp:n.knockbackUp,instantKnockdown:!1,color:n.color})}c<=n.triggerRadius&&i.lifeState!=="down"&&(s=!0)}n.pos.x=Ge(n.pos.x,-12+n.podRadius,Ce.HALF_WIDTH-n.podRadius),n.pos.z=Ge(n.pos.z,-12+n.podRadius,Ce.HALF_DEPTH-n.podRadius)}if(s){n.behavior==="wall"?this.spawnBlast({ownerId:n.ownerId,shape:"wall",pos:{x:n.pos.x,y:Ce.FLOOR_Y,z:n.pos.z},yaw:n.yaw,radius:n.wallWidth*.5,halfWidth:n.wallWidth*.5,height:n.wallHeight,totalFrames:n.wallDurationFrames,damage:n.damage,downPower:n.downPower,knockbackSpeed:n.knockbackSpeed,knockbackUp:n.knockbackUp,instantKnockdown:!1,appliesFreeze:!1,color:n.color}):this.spawnBlast({ownerId:n.ownerId,shape:"sphere",pos:{...n.pos},yaw:0,radius:n.blastRadius,halfWidth:0,height:0,totalFrames:n.blastDurationFrames,damage:n.damage,downPower:n.downPower,knockbackSpeed:n.knockbackSpeed,knockbackUp:n.knockbackUp,instantKnockdown:!1,appliesFreeze:!1,color:n.color});continue}t.push(n)}this.pods=t}spawnBlast(e){this.blasts.push({id:this.nextEntityId++,ownerId:e.ownerId,shape:e.shape,pos:e.pos,yaw:e.yaw,radius:e.radius,halfWidth:e.halfWidth,height:e.height,remainingFrames:e.totalFrames,totalFrames:e.totalFrames,damage:e.damage,downPower:e.downPower,knockbackSpeed:e.knockbackSpeed,knockbackUp:e.knockbackUp,instantKnockdown:e.instantKnockdown,appliesFreeze:e.appliesFreeze,color:e.color,hitIds:new Set}),this.events.cameraShake=Math.max(this.events.cameraShake,bt.SHAKE_BLAST),this.events.vfx.push({kind:"blast",pos:{...e.pos},color:e.color,scale:e.radius})}pointInsideWallBlast(e,t,n){if(e.y-t>n.pos.y+n.height||e.y+t<n.pos.y)return!1;const i=e.x-n.pos.x,s=e.z-n.pos.z,a=Math.sin(n.yaw),o=Math.cos(n.yaw),c=o,l=-a,h=Math.abs(i*a+s*o),u=Math.abs(i*c+s*l);return h<=$e.WALL_BARRIER_THICKNESS*.5+t&&u<=n.halfWidth+t}stepBlasts(){const e=[];for(const t of this.blasts){t.remainingFrames--;const n=this.robos[t.ownerId===0?1:0],i=Ot[n.loadout.body],s=Je.ROBO_RADIUS*i.hitboxScale;if(t.shape==="wall"){const a={x:n.pos.x,y:n.pos.y+Je.ROBO_HEIGHT*.5,z:n.pos.z};if(n.lifeState!=="down"&&this.pointInsideWallBlast(a,s,t)){const o=Math.sin(t.yaw),c=Math.cos(t.yaw),l=(n.pos.x-t.pos.x)*o+(n.pos.z-t.pos.z)*c>=0?1:-1,h=o*l,u=c*l;n.pos.x+=h*.18,n.pos.z+=u*.18,n.vel.x=h*$e.WALL_BARRIER_PUSH_SPEED,n.vel.z=u*$e.WALL_BARRIER_PUSH_SPEED,!t.hitIds.has(n.id)&&n.lifeState==="active"&&(t.hitIds.add(n.id),this.applyHit(n,t.damage,t.downPower,h*t.knockbackSpeed,t.knockbackUp,u*t.knockbackSpeed,t.instantKnockdown,t.appliesFreeze))}}else if(t.shape==="shockwave"){const a=1-t.remainingFrames/Math.max(t.totalFrames,1),o=t.radius*($e.SHOCKWAVE_MIN_RADIUS_RATIO+(1-$e.SHOCKWAVE_MIN_RADIUS_RATIO)*Math.min(1,a*1.15)),c=it(n.pos.x-t.pos.x,n.pos.z-t.pos.z),l=n.pos.y<=t.pos.y+t.height;if(!t.hitIds.has(n.id)&&n.lifeState==="active"&&l&&c<=o+s){t.hitIds.add(n.id);const h=n.pos.x-t.pos.x,u=n.pos.z-t.pos.z,d=Math.max(it(h,u),De.EPSILON);this.applyHit(n,t.damage,t.downPower,h/d*t.knockbackSpeed,t.knockbackUp,u/d*t.knockbackSpeed,t.instantKnockdown,t.appliesFreeze)}}else if(!t.hitIds.has(n.id)&&this.checkProjectileHitRobo(t.pos,t.radius,n)){t.hitIds.add(n.id);const a=n.pos.x-t.pos.x,o=n.pos.z-t.pos.z,c=Math.max(it(a,o),De.EPSILON),l=a/c,h=o/c;this.applyHit(n,t.damage,t.downPower,l*t.knockbackSpeed,t.knockbackUp,h*t.knockbackSpeed,t.instantKnockdown,t.appliesFreeze)}t.remainingFrames>0&&e.push(t)}this.blasts=e}stepDashGhosts(){const e=[];for(const t of this.dashGhosts)t.remainingFrames--,t.remainingFrames>0&&e.push(t);this.dashGhosts=e}checkProjectileHitRobo(e,t,n){if(n.lifeState==="down"||n.lifeState==="rebirth")return!1;const i=Ot[n.loadout.body],s=Je.ROBO_RADIUS*i.hitboxScale,a=Ge(e.y,n.pos.y,n.pos.y+Je.ROBO_HEIGHT),o=e.x-n.pos.x,c=e.y-a,l=e.z-n.pos.z,h=t+s;return o*o+c*c+l*l<=h*h}applyHit(e,t,n,i,s,a,o,c){if(e.lifeState!=="active")return;e.hp=Math.max(0,e.hp-t),e.downGauge+=n,e.ticksSinceHit=0,e.hitFlashFrames=$e.HIT_FLASH_FRAMES,c&&(e.freezeFrames=$e.FREEZE_DURATION_FRAMES),this.events.vfx.push({kind:"hit",pos:{x:e.pos.x,y:e.pos.y+Je.ROBO_HEIGHT*.55,z:e.pos.z},color:c?Ue.HIT_FREEZE_COLOR:Ue.HIT_SPARK_COLOR,scale:o?1.35:1,isFreeze:c});const l=Ot[e.loadout.body],h=wn[e.loadout.legs],u=l.knockbackResist*h.knockbackResistMult,d=i*u,f=s*u,g=a*u;e.hp<=0||o||e.downGauge>=e.downThreshold?(e.lifeState="knockdown",e.stateTimer=0,e.downGauge=e.downThreshold,e.dashPhase="none",e.actionKind="none",e.actionStartup=0,e.actionRecovery=0,e.gunBurstRemaining=0,e.vel.x=d,e.vel.y=Math.max(f,5.4),e.vel.z=g,e.grounded=!1,this.events.cameraShake=Math.max(this.events.cameraShake,bt.SHAKE_KNOCKDOWN)):(e.vel.x=e.vel.x*.4+d*.65,e.vel.z=e.vel.z*.4+g*.65,f>2.5&&(e.vel.y=Math.max(e.vel.y,f*.45),e.grounded=!1),this.events.cameraShake=Math.max(this.events.cameraShake,bt.SHAKE_HIT))}checkMatchEnd(){const e=this.robos[0].hp<=0,t=this.robos[1].hp<=0;if(e&&t){this.winner="draw";return}if(e){this.winner=1;return}if(t){this.winner=0;return}this.remainingTicks<=0&&(this.robos[0].hp>this.robos[1].hp?this.winner=0:this.robos[1].hp>this.robos[0].hp?this.winner=1:this.winner="draw")}}class Mx{constructor(e){this.callbacks=e;const t=this.loadSavedGarage();this.selectedPaint=t.loadout.paint??"factory",this.populateSelect(this.selBody,Object.values(Ot),t.loadout.body),this.populateSelect(this.selGun,Object.values(fn),t.loadout.gun),this.populateSelect(this.selBomb,Object.values(Xn),t.loadout.bomb),this.populateSelect(this.selPod,Object.values(Rn),t.loadout.pod),this.populateSelect(this.selLegs,Object.values(wn),t.loadout.legs),this.populateSelect(this.selArena,Object.values(Cn),t.arena),this.populateSelect(this.selCpu,Object.values(dn),t.cpu),this.rangeDeadzone.value=t.deadzone.toFixed(3),this.valDeadzone.textContent=t.deadzone.toFixed(3).replace(/0$/,""),this.buildPaintSwatches();const n=()=>{this.refreshSetupDescriptions(!0),this.saveGarageState(),this.callbacks.onPreviewLoadoutChange(this.getSelectedLoadout(),this.getSelectedCpu(),this.getSelectedArena(),!0)};for(const s of[this.selBody,this.selGun,this.selBomb,this.selPod,this.selLegs])s.addEventListener("change",n);const i=()=>{this.refreshSetupDescriptions(!1),this.saveGarageState(),this.callbacks.onPreviewLoadoutChange(this.getSelectedLoadout(),this.getSelectedCpu(),this.getSelectedArena(),!1)};this.selCpu.addEventListener("change",i),this.selArena.addEventListener("change",i),this.rangeDeadzone.addEventListener("input",()=>{const s=parseFloat(this.rangeDeadzone.value);this.valDeadzone.textContent=s.toFixed(3).replace(/0$/,""),this.saveGarageState(),this.callbacks.onDeadzoneChange(s)}),this.btnRandomize.addEventListener("click",()=>{this.randomizeLoadout()}),this.btnBotBattle.addEventListener("click",()=>{this.saveGarageState(),this.callbacks.onStartBotVsBot(this.getSelectedLoadout(),this.getSelectedCpu(),this.getSelectedArena())}),this.btnStart.addEventListener("click",()=>{this.saveGarageState(),this.callbacks.onStartBattle(this.getSelectedLoadout(),this.getSelectedCpu(),this.getSelectedArena())}),this.btnResume.addEventListener("click",()=>this.callbacks.onResumeBattle()),this.btnRematch.addEventListener("click",()=>this.callbacks.onRematch()),this.btnBackSetup.addEventListener("click",()=>this.callbacks.onBackToSetup()),this.refreshSetupDescriptions(!1),this.callbacks.onDeadzoneChange(t.deadzone)}hudEl=this.mustGet("hud");setupEl=this.mustGet("setup-overlay");resultEl=this.mustGet("result-overlay");garageUnitName=this.mustGet("garage-unit-name");garagePaintName=this.mustGet("garage-paint-name");selBody=this.mustGet("sel-body");selGun=this.mustGet("sel-gun");selBomb=this.mustGet("sel-bomb");selPod=this.mustGet("sel-pod");selLegs=this.mustGet("sel-legs");selArena=this.mustGet("sel-arena");selCpu=this.mustGet("sel-cpu");paintSwatchesEl=this.mustGet("paint-swatches");descBody=this.mustGet("desc-body");descGun=this.mustGet("desc-gun");descBomb=this.mustGet("desc-bomb");descPod=this.mustGet("desc-pod");descLegs=this.mustGet("desc-legs");descPaint=this.mustGet("desc-paint");descArena=this.mustGet("desc-arena");descCpu=this.mustGet("desc-cpu");statsSummary=this.mustGet("stats-summary");rangeDeadzone=this.mustGet("range-deadzone");valDeadzone=this.mustGet("val-deadzone");gamepadBadge=this.mustGet("gamepad-status");hudInputStatus=this.mustGet("hud-input-status");hudControlsHint=this.mustGet("hud-controls-hint");btnRandomize=this.mustGet("btn-randomize");btnBotBattle=this.mustGet("btn-bot-battle");btnStart=this.mustGet("btn-start");btnResume=this.mustGet("btn-resume");btnRematch=this.mustGet("btn-rematch");btnBackSetup=this.mustGet("btn-back-setup");resultTitle=this.mustGet("result-title");resultSubtitle=this.mustGet("result-subtitle");matchTimerEl=this.mustGet("match-timer");p1Tag=this.mustGet("p1-tag");p2Tag=this.mustGet("p2-tag");p1Name=this.mustGet("p1-name");p2Name=this.mustGet("p2-name");p1State=this.mustGet("p1-state");p2State=this.mustGet("p2-state");p1HpBar=this.mustGet("p1-hp-bar");p2HpBar=this.mustGet("p2-hp-bar");p1HpText=this.mustGet("p1-hp-text");p2HpText=this.mustGet("p2-hp-text");p1DownBar=this.mustGet("p1-down-bar");p2DownBar=this.mustGet("p2-down-bar");p1Cd={gun:this.mustGet("p1-cd-gun"),bomb:this.mustGet("p1-cd-bomb"),pod:this.mustGet("p1-cd-pod"),dash:this.mustGet("p1-cd-dash")};p2Cd={gun:this.mustGet("p2-cd-gun"),bomb:this.mustGet("p2-cd-bomb"),pod:this.mustGet("p2-cd-pod"),dash:this.mustGet("p2-cd-dash")};selectedPaint=Zr.paint;prevStats=null;isSpectator=!1;getSelectedLoadout(){return{body:this.selBody.value,gun:this.selGun.value,bomb:this.selBomb.value,pod:this.selPod.value,legs:this.selLegs.value,paint:this.selectedPaint}}getSelectedCpu(){return this.selCpu.value}getSelectedArena(){return this.selArena.value}getSelectedDeadzone(){return Ge(parseFloat(this.rangeDeadzone.value),Ht.MIN_DEADZONE,Ht.MAX_DEADZONE)}showSetup(e){this.setupEl.classList.remove("hidden"),this.resultEl.classList.add("hidden"),this.hudEl.classList.add("hidden"),this.btnResume.classList.toggle("hidden",!e),this.btnStart.textContent=e?"REINICIAR BATALHA":"INICIAR BATALHA"}showBattle(e=!1){this.isSpectator=e,this.setupEl.classList.add("hidden"),this.resultEl.classList.add("hidden"),this.hudEl.classList.remove("hidden"),this.p1Tag.textContent=e?"BOT 1":"P1",this.p2Tag.textContent=e?"BOT 2":"CPU",this.hudInputStatus.classList.toggle("spectator-pill",e),e?(this.hudInputStatus.textContent="MODO ESPECTADOR • BOT vs BOT AO VIVO",this.hudControlsHint.textContent="Luta 100% automática (sem precisar interagir) | R: Nova luta aleatória | Esc: Garagem"):this.hudControlsHint.textContent="WASD/Setas: Mover | Espaço: Pulo/Dash | Shift: Air Dash | J: Gun | K: Bomb | L: Pod | Esc: Garagem | R: Rematch"}showResult(e,t=!1,n){this.resultEl.classList.remove("hidden");const i=t?"BOT 1":"PLAYER 1",s=t?"BOT 2":"CPU",a=t&&typeof n=="number"?` Próxima luta aleatória em ${Math.max(1,Math.ceil(n))}s...`:"";e.winner===0?(this.resultTitle.textContent=`${i} WINS`,this.resultSubtitle.textContent=`${e.robos[0].name} venceu com ${Math.ceil(e.robos[0].hp)} HP restante.${a}`):e.winner===1?(this.resultTitle.textContent=`${s} WINS`,this.resultSubtitle.textContent=`${e.robos[1].name} venceu com ${Math.ceil(e.robos[1].hp)} HP restante.${a}`):(this.resultTitle.textContent="DRAW",this.resultSubtitle.textContent=`Empate na Basic Arena.${a}`),this.btnRematch.textContent=t?"PRÓXIMA LUTA ALEATÓRIA (R)":"REVANCHE IMEDIATA (R)"}updateInputMeta(e){if(e.gamepadConnected){const t=e.gamepadName.length>22?`${e.gamepadName.slice(0,22)}…`:e.gamepadName;this.gamepadBadge.textContent=`Xbox: ${t}`,this.gamepadBadge.classList.add("connected"),this.isSpectator||(this.hudInputStatus.textContent=e.usingGamepad?`Gamepad ativo (DZ ${e.deadzone.toFixed(2)})`:`Teclado + Gamepad pronto (DZ ${e.deadzone.toFixed(2)})`)}else this.gamepadBadge.textContent="Gamepad: aguardando Xbox...",this.gamepadBadge.classList.remove("connected"),this.isSpectator||(this.hudInputStatus.textContent="Teclado ativo (conecte controle Xbox a qualquer momento)")}updateHud(e){const t=Math.ceil(e.remainingTicks/De.FIXED_HZ);this.matchTimerEl.textContent=String(Math.max(0,t)).padStart(2,"0"),this.updateFighterHud(e.robos[0],this.p1Name,this.p1State,this.p1HpBar,this.p1HpText,this.p1DownBar,this.p1Cd),this.updateFighterHud(e.robos[1],this.p2Name,this.p2State,this.p2HpBar,this.p2HpText,this.p2DownBar,this.p2Cd)}buildPaintSwatches(){this.paintSwatchesEl.innerHTML="";for(const e of Object.values(Ci)){const t=document.createElement("button");t.type="button",t.className=`paint-swatch-btn${e.id===this.selectedPaint?" active":""}`,t.dataset.paint=e.id,t.title=e.name,t.innerHTML=`
        <span class="swatch-dot" style="background: linear-gradient(135deg, ${e.swatchPrimary} 55%, ${e.swatchAccent} 55%);"></span>
        <span>${e.id.toUpperCase()}</span>
      `,t.addEventListener("click",()=>{this.selectedPaint=e.id,this.updatePaintSwatchSelection(),this.refreshSetupDescriptions(!1),this.saveGarageState(),this.callbacks.onPreviewLoadoutChange(this.getSelectedLoadout(),this.getSelectedCpu(),this.getSelectedArena(),!0)}),this.paintSwatchesEl.appendChild(t)}}updatePaintSwatchSelection(){const e=this.paintSwatchesEl.querySelectorAll(".paint-swatch-btn");for(const t of e)t.classList.toggle("active",t.dataset.paint===this.selectedPaint)}randomizeLoadout(){const e=t=>t[Math.floor(Math.random()*t.length)];this.selBody.value=e(Object.keys(Ot)),this.selGun.value=e(Object.keys(fn)),this.selBomb.value=e(Object.keys(Xn)),this.selPod.value=e(Object.keys(Rn)),this.selLegs.value=e(Object.keys(wn)),this.selArena.value=e(Object.keys(Cn)),this.selectedPaint=e(Object.keys(Ci)),this.updatePaintSwatchSelection(),this.refreshSetupDescriptions(!0),this.saveGarageState(),this.callbacks.onPreviewLoadoutChange(this.getSelectedLoadout(),this.getSelectedCpu(),this.getSelectedArena(),!0)}computeStats(e){const t=Ot[e.body],n=wn[e.legs],i=fn[e.gun],s=Xn[e.bomb],a=Rn[e.pod],o=t.maxHp,c=t.moveSpeed*n.speedMult,l=t.jumpVelocity*n.jumpMult+t.maxAirJumps*1.4+(1-t.fallGravityMult*n.fallGravityMult)*2.5,h=t.dashSpeed*n.dashSpeedMult+(t.maxAirDashes-1)*3.2+(n.dashDurationMult-1)*4+t.dashTurnRateRadPerTick*18,u=t.downThreshold/Math.max(.4,t.knockbackResist*n.knockbackResistMult),d=i.damage*i.burstCount*i.pelletsPerShot,f=s.damage*s.count,g=a.damage*a.spawnCount,_=d*.55+f*.9+g*.75;return{hp:o,speed:c,jump:l,dash:h,downRes:u,firepower:_}}refreshSetupDescriptions(e){const t=this.getSelectedLoadout(),n=dn[this.getSelectedCpu()],i=Cn[this.getSelectedArena()],s=Ot[t.body],a=fn[t.gun],o=Xn[t.bomb],c=Rn[t.pod],l=wn[t.legs],h=Ci[this.selectedPaint];this.garageUnitName.textContent=s.name.toUpperCase(),this.garagePaintName.textContent=h.name,this.descBody.textContent=s.description,this.descGun.textContent=a.description,this.descBomb.textContent=o.description,this.descPod.textContent=c.description,this.descLegs.textContent=l.description,this.descPaint.textContent=h.description,this.descArena.textContent=i.description,this.descCpu.textContent=n.description;const u=this.computeStats(t),d=e?this.prevStats:null,f=[{label:"HP Máximo",value:u.hp,prevValue:d?d.hp:null,max:Re.STAT_MAX.HP,display:`${Math.round(u.hp)}`},{label:"Velocidade",value:u.speed,prevValue:d?d.speed:null,max:Re.STAT_MAX.SPEED,display:`${(s.moveSpeed*l.speedMult).toFixed(1)} u/s`},{label:"Salto & Ar",value:u.jump,prevValue:d?d.jump:null,max:Re.STAT_MAX.JUMP,display:`${(s.jumpVelocity*l.jumpMult).toFixed(1)} u/s${s.maxAirJumps>0?" +2x":""}`},{label:"Air Dash",value:u.dash,prevValue:d?d.dash:null,max:Re.STAT_MAX.DASH,display:`${(s.dashSpeed*l.dashSpeedMult).toFixed(1)} u/s${s.maxAirDashes>1?` (${s.maxAirDashes}x)`:""}`},{label:"Down Resistance",value:u.downRes,prevValue:d?d.downRes:null,max:Re.STAT_MAX.DOWN_RES,display:`${s.downThreshold} (${Math.round((1-s.knockbackResist*l.knockbackResistMult)*100)}% KB)`},{label:"Poder de Fogo",value:u.firepower,prevValue:d?d.firepower:null,max:Re.STAT_MAX.FIREPOWER,display:`${Math.round(u.firepower)} pts`}];this.statsSummary.innerHTML=f.map(g=>{const _=Ge(g.value/g.max*100,5,100);let m="",p="stat-fill";if(g.prevValue!==null){const v=Math.round((g.value-g.prevValue)/Math.max(g.prevValue,1)*100);v>=1?(m=`<span class="stat-delta up">+${v}%</span>`,p="stat-fill changed-up"):v<=-1&&(m=`<span class="stat-delta down">${v}%</span>`,p="stat-fill changed-down")}return`
          <div class="stat-bar-row">
            <div class="stat-bar-head">
              <span class="stat-bar-label">${g.label}</span>
              <span class="stat-bar-val">${m}<strong>${g.display}</strong></span>
            </div>
            <div class="stat-track">
              <div class="${p}" style="width: ${_.toFixed(1)}%"></div>
            </div>
          </div>
        `}).join(""),this.prevStats=u}saveGarageState(){try{const e={loadout:this.getSelectedLoadout(),cpu:this.getSelectedCpu(),arena:this.getSelectedArena(),deadzone:this.getSelectedDeadzone()};window.localStorage.setItem(Re.STORAGE_KEY,JSON.stringify(e))}catch{}}loadSavedGarage(){const e={loadout:{...Zr},cpu:Ql,arena:as,deadzone:Ht.DEFAULT_DEADZONE};try{const t=window.localStorage.getItem(Re.STORAGE_KEY);if(!t)return e;const n=JSON.parse(t),i=n.loadout??{},s=i.body&&i.body in Ot?i.body:e.loadout.body,a=i.gun&&i.gun in fn?i.gun:e.loadout.gun,o=i.bomb&&i.bomb in Xn?i.bomb:e.loadout.bomb,c=i.pod&&i.pod in Rn?i.pod:e.loadout.pod,l=i.legs&&i.legs in wn?i.legs:e.loadout.legs,h=i.paint&&i.paint in Ci?i.paint:e.loadout.paint??"factory",u=n.cpu&&n.cpu in dn?n.cpu:e.cpu,d=n.arena&&n.arena in Cn?n.arena:e.arena,f=typeof n.deadzone=="number"&&Number.isFinite(n.deadzone)?Ge(n.deadzone,Ht.MIN_DEADZONE,Ht.MAX_DEADZONE):e.deadzone;return{loadout:{body:s,gun:a,bomb:o,pod:c,legs:l,paint:h},cpu:u,arena:d,deadzone:f}}catch{return e}}updateFighterHud(e,t,n,i,s,a,o){t.textContent=e.name.toUpperCase();const c=e.hp/Math.max(e.maxHp,1)*100;i.style.width=`${Math.max(0,Math.min(100,c)).toFixed(1)}%`,s.textContent=`${Math.ceil(e.hp)} / ${e.maxHp}`;const l=e.downGauge/Math.max(e.downThreshold,1)*100;a.style.width=`${Math.max(0,Math.min(100,l)).toFixed(1)}%`,this.applyStateBadge(n,e.lifeState);const h=fn[e.loadout.gun].cooldownFrames,u=Xn[e.loadout.bomb].cooldownFrames,d=Rn[e.loadout.pod].cooldownFrames,f=Math.max(1,Math.round(Ot[e.loadout.body].dashCooldownFrames*wn[e.loadout.legs].dashCooldownMult));o.gun.style.width=`${(1-e.gunCooldown/Math.max(h,1))*100}%`,o.bomb.style.width=`${(1-e.bombCooldown/Math.max(u,1))*100}%`,o.pod.style.width=`${(1-e.podCooldown/Math.max(d,1))*100}%`,o.dash.style.width=`${(1-e.dashCooldown/Math.max(f,1))*100}%`}applyStateBadge(e,t){e.textContent=t.toUpperCase(),e.className=`state-badge state-${t}`}populateSelect(e,t,n){e.innerHTML="";for(const i of t){const s=document.createElement("option");s.value=i.id,s.textContent=i.name,i.id===n&&(s.selected=!0),e.appendChild(s)}}mustGet(e){const t=document.getElementById(e);if(!t)throw new Error(`Missing required DOM element: #${e}`);return t}}function ts(){const r=e=>e[Math.floor(Math.random()*e.length)];return{body:r(Object.keys(Ot)),gun:r(Object.keys(fn)),bomb:r(Object.keys(Xn)),pod:r(Object.keys(Rn)),legs:r(Object.keys(wn)),paint:r(Object.keys(Ci))}}function to(){const r=Object.keys(dn);return r[Math.floor(Math.random()*r.length)]}function no(r){const e=Object.keys(Cn),t=e.indexOf(r);return e[(t+1)%e.length]}async function Ex(){const r=document.getElementById("game-canvas");if(!r)throw new Error("Missing #game-canvas element");const e=new vx,t=await e.loadAll();let n={...Zr},i=Ql,s=as,a={...Zr},o={...dn[i].loadout},c="setup",l="p1_vs_cpu",h=!1,u=0,d=0;const f=new Sx(n,dn[i].loadout,s),g=new $l(eo(n),1),_=new $l(i,2),m=new F0(r,e,t),p=new hu(r),v=(C,E,S)=>{l="p1_vs_cpu",n={...C},i=E,s=S,f.reset(n,dn[i].loadout,s),_.reset(i,2),h=!1,d=0,c="playing",x.showBattle(!1),x.updateHud(f)},M=(C,E,S,I)=>{l="bot_vs_bot",u++,s=S,a={...C},o={...E},f.reset(a,o,S),g.reset(eo(a),u*2+1),_.reset(I??eo(o),u*2+2),h=!1,d=0,c="playing",x.showBattle(!0),x.updateHud(f)},x=new Mx({onStartBattle:(C,E,S)=>{v(C,E,S)},onStartBotVsBot:(C,E,S)=>{n={...C},i=E,M(n,dn[i].loadout,S,i)},onResumeBattle:()=>{c==="paused"&&(c="playing",x.showBattle(l==="bot_vs_bot"))},onRematch:()=>{if(l==="bot_vs_bot"){const C=to(),E=no(s);M(ts(),ts(),E,C)}else v(n,i,s)},onBackToSetup:()=>{c="setup",h=!1,d=0,f.reset(n,dn[i].loadout,s),m.updateGaragePreview(n,!1),x.showSetup(!1)},onDeadzoneChange:C=>{p.setDeadzone(C)},onPreviewLoadoutChange:(C,E,S,I)=>{m.updateGaragePreview(C,I),c==="setup"&&(n={...C},i=E,s=S,f.reset(n,dn[i].loadout,s))}});n=x.getSelectedLoadout(),i=x.getSelectedCpu(),s=x.getSelectedArena(),f.reset(n,dn[i].loadout,s),_.reset(i,2),m.updateGaragePreview(n,!1),x.showSetup(!1);let b=performance.now(),T=0;const R=C=>{const E=Math.max(0,(C-b)/1e3);b=C;const S=Math.min(E,De.MAX_FRAME_DT);if(p.pollSystemButtons(),x.updateInputMeta(p.getMeta()),p.consumePausePressed()&&(c==="playing"?(c="paused",d=0,m.updateGaragePreview(x.getSelectedLoadout(),!1),x.showSetup(!0)):c==="paused"&&(c="playing",x.showBattle(l==="bot_vs_bot"))),p.consumeRematchPressed()&&(c==="playing"||c==="result"))if(l==="bot_vs_bot"){const I=to(),B=no(s);M(ts(),ts(),B,I)}else v(n,i,s);if(c==="playing"||c==="result"){T+=S;let I=0;for(;T>=De.FIXED_DT&&I<De.MAX_TICKS_PER_FRAME;){const B=l==="bot_vs_bot"?g.computeInput(f.robos[0],f.robos[1],f.guns,f.bombs,f.pods,f.blasts,f.obstacles):p.sampleTickInput(),U=_.computeInput(f.robos[1],f.robos[0],f.guns,f.bombs,f.pods,f.blasts,f.obstacles);f.step(B,U),m.notifySimEvents(f),T-=De.FIXED_DT,I++}if(f.winner!==null&&!h&&(h=!0,c="result",l==="bot_vs_bot"?(d=wt.SPECTATOR_AUTO_REMATCH_SEC,x.showResult(f,!0,d)):x.showResult(f,!1)),c==="result"&&l==="bot_vs_bot"&&d>0)if(d-=S,d<=0){const B=to(),U=no(s);M(ts(),ts(),U,B)}else x.showResult(f,!0,d);x.updateHud(f)}else T=0;m.render(f,c==="setup"||c==="paused"),requestAnimationFrame(R)};requestAnimationFrame(R)}Ex().catch(r=>{console.error("Failed to bootstrap Robot Colosseum:",r)});
