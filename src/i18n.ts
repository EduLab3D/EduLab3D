import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

export const resources = {
  en: {
    translation: {
      "nav": {
        "experiments": "Experiments",
        "about": "About",
        "creators": "Creators",
        "browse": "Browse"
      },
      "home": {
        "title": "Welcome to our Universe,",
        "subtitle": "EduLab3D!",
        "description": "Interactive science experiments built for live class demos.",
        "start_experiment": "Get Started",
        "view_all": "View All Experiments",
        "learn_more": "Learn More",
        "welcome": "Welcome aboard"
      },
      "experiments": {
        "state-changes": {
          "title": "Water State Changes",
          "summary": "Dial temperature and pressure to observe water shifting between ice, liquid, and vapor in real time."
        },
        "boyles-law": {
          "title": "Boyle's Law Piston",
          "summary": "Compress or expand a virtual syringe to see the inverse relationship between pressure and volume."
        },
        "planet-orbits": {
          "title": "Planet Orbit Sandbox",
          "summary": "Drag planets to adjust orbital radius and watch how period and velocity respond in real time."
        },
        "pendulum-playground": {
          "title": "Pendulum Playground",
          "summary": "Set length and mass to explore how a pendulum’s period changes, then watch energy swap between potential and kinetic."
        },
        "refraction-lab": {
          "title": "Light Refraction Tank",
          "summary": "Swap materials in a shallow tank to visualize how indices of refraction bend a laser beam."
        },
        "circuits-mini": {
          "title": "Mini Circuit Builder",
          "summary": "Add batteries and bulbs in series, flip the switch, and watch current and brightness respond."
        },
        "plate-tectonics": {
          "title": "Plate Tectonics Slider",
          "summary": "Slide continental plates toward, past, or away from each other to see ridges, mountains, and quakes form."
        },
        "charles-law": {
          "title": "Charles's Law Piston",
          "summary": "Heat and cool a sealed gas at constant pressure and watch the piston follow Charles's law."
        },
        "buoyancy-lab": {
          "title": "Float or Sink: Buoyancy Lab",
          "summary": "Change the block's density and the fluid to see why objects float, sink, or hang suspended."
        },
        "lens-lab": {
          "title": "Convex Lens Image Lab",
          "summary": "Set the focal length and object distance, then read the image position, size, and type."
        }
      },
      "common": {
        "level": "Level",
        "duration": "Duration",
        "focus": "Focus",
        "tags": "Tags",
        "beginner": "Beginner",
        "intermediate": "Intermediate",
        "advanced": "Advanced",
        "webgl_unsupported": "This device cannot display the 3D scene. The controls and readouts below still work."
      },
      "experiments_page": {
        "eyebrow": "Live catalogue",
        "title": "Experiments built for curious classrooms.",
        "lede": "Filter by level, subject focus, or concept to find the perfect starting point. Every simulation includes pacing tips, printable lab notes, and built-in assessment moments.",
        "search_label": "Search experiments",
        "search_placeholder": "Try “Boyle’s law” or “plasma”",
        "matches": "matches",
        "empty": "No experiments match that search yet. Try another term or focus area.",
        "launch": "Launch simulation",
        "all": "All",
        "level_filter": "Filter by level",
        "focus_filter": "Filter by subject",
        "coming_soon": "Coming soon"
      },
      "browser_menu": {
        "heading": {
          "eyebrow": "Quick navigation",
          "title": "Browse the lab menu",
          "subtitle": "Jump into the sections you visit the most. Each card reveals focused shortcuts so you can get moving faster."
        },
        "about": {
          "label": "About",
          "tagline": "Mission, story, and the humans building EduLab3D.",
          "what_is": "What is EduLab3D?",
          "what_is_desc": "Why we exist and how the lab works.",
          "creators": "Creators",
          "creators_desc": "Meet the students behind the experiments."
        },
        "experiments": {
          "label": "Experiments",
          "tagline": "Curated simulations grouped by difficulty and topic.",
          "by_level": "By level",
          "by_level_desc": "Pick Beginner, Intermediate, or Advanced.",
          "all": "All experiments",
          "all_desc": "Browse the full catalogue at once."
        },
        "contact": {
          "label": "Contact",
          "tagline": "Get help, share feedback, or contribute.",
          "email": "Email support",
          "github": "GitHub",
          "github_desc": "Open source repo & issues."
        }
      },
      "creators_page": {
        "eyebrow": "The Team",
        "title": "Meet the Creators",
        "lede": "We are a group of passionate students and developers building the future of science education.",
        "devlog": {
          "role": "Lead Developer & Designer",
          "desc": "Crafting the user interface and experience. Passionate about making complex tools feel simple and intuitive."
        },
        "waxify": {
          "role": "Simulation Developer",
          "desc": "Building the core physics and simulation logic. Focused on accuracy and creating immersive interactive experiments."
        },
        "discord": "Discord"
      },
      "about_page": {
        "eyebrow": "About Us",
        "title": "Empowering the next generation of scientists.",
        "lede": "EduLab3D is an open-source initiative built by students, for students. Our mission is to make high-quality science education accessible to everyone, anywhere, through interactive 3D simulations.",
        "story_title": "Our Story",
        "story_p1": "It started with a simple question: \"Why are science labs so expensive?\" We realized that many schools lack the resources to provide hands-on experiments for their students. By leveraging modern web technologies, we can bring the lab to the browser, free of charge.",
        "story_p2": "What began as a small hackathon project has grown into a platform used by classrooms around the world. We believe that visual learning is key to understanding complex scientific concepts.",
        "involved_title": "Get Involved",
        "involved_p": "We are always looking for contributors! Whether you are a developer, designer, or teacher, there is a place for you in our community.",
        "contact_us": "Contact Us"
      },
      "not_found": {
        "title": "404",
        "subtitle": "Lost in the Void",
        "desc": "The coordinates you entered don't match any known sector in our universe. Let's get you back to solid ground.",
        "back_home": "Return to Base"
      },
      "water_state": {
        "eyebrow": "Water State Lab",
        "title": "Dial temperature and pressure, watch the phase respond.",
        "lede": "Students see an immediate response in the blob and the live metrics every time you nudge temperature or pressure. Use it to debate latent heat, triple points, or why pressure cookers boil higher.",
        "placeholder_pill": "Includes guided teacher prompts",
        "current_phase": "Current Phase",
        "density": "Density",
        "energy": "Energy",
        "temperature": "Temperature",
        "pressure": "Pressure",
        "boiling_point": "Boiling point",
        "phase_indicator": "Phase indicator recalculates from the saturation curve on every slider move.",
        "browse_others": "Browse other experiments",
        "scene_hint": "Three.js scene reacts to your slider inputs.",
        "teacher_prompts": {
          "eyebrow": "Teacher prompts",
          "title": "Turn slider moves into a think-pair-share moment.",
          "tips": [
            "Use the sliders to move across the phase boundary and ask students to predict before revealing.",
            "Pause at 100°C to discuss latent heat—temperature stays pinned while phase shifts.",
            "Switch pressure to >2.4 atm and highlight how the boiling point climbs noticeably."
          ]
        },
        "demo_nuggets": {
          "eyebrow": "Demo nuggets",
          "title": "Lean on numbers when curiosity spikes.",
          "facts": [
            "Water’s triple point occurs at 0.01°C and 0.006 atm—a tricky scenario that requires vacuum chambers.",
            "Latent heat of vaporization is roughly 2260 kJ/kg, far larger than fusion (334 kJ/kg).",
            "High-pressure cooking works because steam cannot form until the liquid becomes much hotter."
          ]
        },
        "phases": {
          "ice": {
            "label": "Solid (Ice)",
            "description": "Hydrogen bonds lock molecules into a lattice. Vibrations slow, density rises, and vapor almost disappears."
          },
          "liquid": {
            "label": "Liquid",
            "description": "Molecules slip past each other; density peaks and surface tension plays a starring role in every lab demo."
          },
          "vapor": {
            "label": "Gas (Vapor)",
            "description": "Particles zip apart, filling any container. Pressure dominates behavior and convection cells ignite."
          }
        }
      },
      "refraction_lab": {
        "title": "Light Refraction Tank",
        "back_to_lab": "Back to Lab",
        "drag_hint": "Drag to rotate • Scroll to zoom",
        "incident_angle": "Incident Angle",
        "medium_1": "Medium 1 (Top)",
        "medium_2": "Medium 2 (Bottom)",
        "index_n": "Index (n) =",
        "tir": "Total Internal Reflection",
        "simplified_note": "Simplified model: the reflected beam and brightness are approximations for teaching, not a full ray trace.",
        "materials": {
          "Air": "Air",
          "Water": "Water",
          "Glass": "Glass",
          "Diamond": "Diamond"
        }
      },
      "boyle_lab": {
        "title": "Boyle's Law Piston",
        "subtitle": "Slide the piston to compress or expand a sealed chamber and highlight the inverse relationship between pressure and volume.",
        "back_to_lab": "Back to Lab",
        "drag_hint": "Drag to orbit • Scroll to zoom",
        "piston_hint": "Drag the piston head up or down, or move the slider.",
        "piston_label": "Piston position",
        "length_readout": "{{value}} cm",
        "pressure_label": "Pressure",
        "pressure_value": "{{value}} atm",
        "volume_label": "Volume",
        "volume_value": "{{value}} mL",
        "molecules_caption": "Particles speed up as the chamber shrinks.",
        "description": "Keep temperature constant and show that doubling the pressure halves the volume. Use the molecules as a visual cue for kinetic energy."
      },
      "pendulum_lab": {
        "title": "Pendulum Playground",
        "subtitle": "Lift the bob, set the string length, and watch the period respond. Mass changes the energy, not the beat.",
        "back_to_lab": "Back to Lab",
        "drag_hint": "Drag to orbit • Scroll to zoom",
        "length_label": "String length",
        "length_value": "{{value}} m",
        "mass_label": "Bob mass",
        "mass_value": "{{value}} kg",
        "period_label": "Period",
        "period_value": "{{value}} s",
        "total_energy_label": "Total energy",
        "energy_value": "{{value}} J",
        "potential_label": "Potential",
        "kinetic_label": "Kinetic",
        "speed_label": "Max speed",
        "speed_value": "{{value}} m/s",
        "mass_note": "The period depends only on length and gravity; a heavier bob carries more energy but swings at the same rate. The 60° release sits outside the small-angle approximation, so the readout is the ideal period."
      },
      "orbit_lab": {
        "title": "Planet Orbit Sandbox",
        "subtitle": "Place a planet at any radius and watch Kepler’s third law set its year and speed.",
        "back_to_lab": "Back to Lab",
        "drag_hint": "Drag the planet to change its orbit • Drag elsewhere to rotate",
        "radius_label": "Orbital radius",
        "radius_value": "{{value}} AU",
        "period_label": "Orbital period",
        "period_value": "{{value}} yr",
        "speed_label": "Orbital speed",
        "speed_value": "{{value}} km/s",
        "drag_note": "Drag the blue planet in or out. One astronomical unit is Earth’s distance from the Sun; periods assume circular orbits around a solar-mass star."
      },
      "circuits_lab": {
        "title": "Mini Circuit Builder",
        "subtitle": "One loop, one current: add bulbs, raise the voltage, and watch every bulb answer.",
        "back_to_lab": "Back to Lab",
        "drag_hint": "Drag to orbit • Scroll to zoom",
        "voltage_label": "Battery voltage",
        "voltage_value": "{{value}} V",
        "bulbs_label": "Bulbs in series",
        "switch_label": "Switch",
        "switch_on": "Closed",
        "switch_off": "Open",
        "current_label": "Current",
        "current_value": "{{value}} A",
        "power_label": "Power per bulb",
        "power_value": "{{value}} W",
        "total_power_label": "Total power",
        "series_note": "In a series loop the same current flows through every element. Each bulb has 6 Ω, so adding bulbs raises resistance, lowers current, and dims all of them."
      },
      "tectonics_lab": {
        "title": "Plate Tectonics Slider",
        "subtitle": "Set a boundary, choose a rate, and run geological time forward to build the feature.",
        "back_to_lab": "Back to Lab",
        "drag_hint": "Drag to orbit • Scroll to zoom",
        "boundary_label": "Boundary type",
        "divergent": "Divergent",
        "convergent": "Convergent",
        "transform": "Transform",
        "divergent_desc": "Plates pull apart. Magma rises in the gap and builds a mid-ocean ridge; new seafloor spreads away from it.",
        "convergent_desc": "Plates push together. The denser plate sinks beneath the other, lifting a mountain chain at the boundary.",
        "transform_desc": "Plates grind past each other. The fault stores and releases stress as earthquakes.",
        "rate_label": "Relative speed",
        "rate_value": "{{value}} cm/yr",
        "time_label": "Elapsed time",
        "time_value": "{{value}} Myr",
        "displacement_label": "Plate displacement",
        "displacement_value": "{{value}} km",
        "crust_age_label": "Seafloor age",
        "age_value": "{{value}} Myr",
        "scale_note": "Motion is illustrative: one scene unit ≈ 400 km. Real plates move at fingernail speed, so the time slider compresses millions of years."
      },
      "charles_lab": {
        "title": "Charles's Law Piston",
        "subtitle": "Keep the pressure constant, warm the gas, and watch the piston rise in proportion to absolute temperature.",
        "back_to_lab": "Back to Lab",
        "drag_hint": "Drag to orbit • Scroll to zoom",
        "temperature_label": "Gas temperature",
        "temperature_value": "{{value}} °C",
        "volume_label": "Gas volume",
        "volume_value": "{{value}} mL",
        "kelvin_label": "Absolute temperature",
        "kelvin_value": "{{value}} K",
        "constant_label": "V / T",
        "constant_value": "{{value}} mL/K",
        "note": "At constant pressure, V/T stays fixed, so the piston rises as the gas warms. The slider stops 50 °C above absolute zero, where the volume would reach zero."
      },
      "buoyancy_lab": {
        "title": "Float or Sink: Buoyancy Lab",
        "subtitle": "Set the block's density and pick a fluid. The block floats when it is less dense than the fluid.",
        "back_to_lab": "Back to Lab",
        "drag_hint": "Drag to orbit • Scroll to zoom",
        "density_label": "Block density",
        "density_value": "{{value}} g/cm³",
        "fluid_label": "Fluid",
        "fluids": {
          "water": "Water",
          "seawater": "Seawater",
          "oil": "Oil",
          "alcohol": "Alcohol"
        },
        "weight_label": "Weight",
        "buoyant_label": "Buoyant force",
        "apparent_label": "Apparent weight",
        "force_value": "{{value}} N",
        "state_label": "State",
        "state_float": "Floats",
        "state_sink": "Sinks",
        "state_neutral": "Suspended",
        "note": "Block volume is fixed at 100 cm³ and g = 9.81 m/s². A floating block displaces its own weight; a sinking block displaces its full volume."
      },
      "lens_lab": {
        "title": "Convex Lens Image Lab",
        "subtitle": "Slide the object across the focal point and watch a real image flip into a virtual one.",
        "back_to_lab": "Back to Lab",
        "drag_hint": "Fixed ray diagram · use the sliders",
        "focal_label": "Focal length",
        "focal_value": "{{value}} cm",
        "object_label": "Object distance",
        "object_value": "{{value}} cm",
        "image_distance_label": "Image distance",
        "image_distance_value": "{{value}} cm",
        "magnification_label": "Magnification",
        "magnification_value": "{{value}}×",
        "type_label": "Image type",
        "type_real": "Real, inverted",
        "type_virtual": "Virtual, upright",
        "type_none": "No image at the focal point",
        "note": "Thin-lens equation: 1/f = 1/v + 1/u. Outside the focal point the image is real and inverted; inside it, the image is virtual, upright, and larger."
      }
    }
  },
  ko: {
    translation: {
      "nav": {
        "experiments": "실험",
        "about": "소개",
        "creators": "제작자",
        "browse": "둘러보기"
      },
      "home": {
        "title": "EduLab3D",
        "subtitle": "인터랙티브 3D 과학 실험",
        "description": "브라우저에서 직접 몰입형 3D 시뮬레이션을 통해 여러 실험을 직접 해보세요.",
        "start_experiment": "실험 시작하기",
        "view_all": "모든 실험 보기",
        "learn_more": "더 알아보기",
        "welcome": "탑승을 환영합니다."
      },
      "experiments": {
        "state-changes": {
          "title": "물의 상태 변화",
          "summary": "온도와 압력을 조절하여 물이 얼음, 액체, 수증기 사이에서 실시간으로 변화하는 것을 관찰하세요."
        },
        "boyles-law": {
          "title": "보일의 법칙 피스톤",
          "summary": "가상 주사기를 압축하거나 확장하여 압력과 부피 사이의 반비례 관계를 확인하세요."
        },
        "planet-orbits": {
          "title": "행성 궤도 샌드박스",
          "summary": "행성을 드래그하여 궤도 반지름을 조정하고 주기와 속도가 실시간으로 어떻게 반응하는지 지켜보세요."
        },
        "pendulum-playground": {
          "title": "진자 놀이터",
          "summary": "길이와 질량을 바꾸며 진자의 주기가 어떻게 변하는지 살펴보고, 위치 에너지와 운동 에너지가 서로 바뀌는 모습을 관찰하세요."
        },
        "refraction-lab": {
          "title": "빛 굴절 탱크",
          "summary": "얕은 탱크의 재료를 바꿔가며 굴절률이 레이저 빔을 어떻게 굽히는지 시각화하세요."
        },
        "circuits-mini": {
          "title": "미니 회로 빌더",
          "summary": "전지를 직렬로 연결하고 전구를 추가한 뒤 스위치를 열고 닫으며 전류와 밝기의 변화를 확인하세요."
        },
        "plate-tectonics": {
          "title": "판 구조론 슬라이더",
          "summary": "대륙판을 서로 향하게, 스치게, 또는 멀어지게 움직여 해령, 산맥, 지진이 형성되는 모습을 확인하세요."
        },
        "charles-law": {
          "title": "샤를 법칙 피스톤",
          "summary": "일정한 압력에서 기체를 가열하거나 냉각하며 피스톤이 샤를 법칙을 따라 움직이는 것을 관찰하세요."
        },
        "buoyancy-lab": {
          "title": "뜨고 가라앉기: 부력 실험",
          "summary": "물체의 밀도와 유체를 바꾸어 물체가 뜨는지, 가라앉는지, 또는 떠 있는지 알아보세요."
        },
        "lens-lab": {
          "title": "볼록렌즈 상 실험",
          "summary": "초점 거리와 물체 거리를 바꾸어 상의 위치, 크기, 종류를 확인하세요."
        }
      },
      "common": {
        "level": "난이도",
        "duration": "소요 시간",
        "focus": "주제",
        "tags": "태그",
        "beginner": "초급",
        "intermediate": "중급",
        "advanced": "고급",
        "webgl_unsupported": "이 기기에서는 3D 장면을 표시할 수 없습니다. 아래 컨트롤과 값은 계속 사용할 수 있습니다."
      },
      "experiments_page": {
        "eyebrow": "라이브 카탈로그",
        "title": "호기심 많은 학교를 위한 실험.",
        "lede": "난이도, 주제, 개념별로 필터링하여 완벽한 시작점을 찾으세요. 모든 시뮬레이션에는 페이싱 팁, 인쇄 가능한 실험 노트, 내장된 평가 순간이 포함되어 있습니다.",
        "search_label": "실험 검색",
        "search_placeholder": "“보일의 법칙” 또는 “플라즈마”를 검색해보세요.",
        "matches": "개 일치",
        "empty": "검색 결과가 없습니다. 다른 용어나 주제로 검색해보세요.",
        "launch": "실험 시작",
        "all": "전체",
        "level_filter": "난이도로 필터링",
        "focus_filter": "주제로 필터링",
        "coming_soon": "준비 중"
      },
      "browser_menu": {
        "heading": {
          "eyebrow": "빠른 이동",
          "title": "실험실 메뉴 둘러보기",
          "subtitle": "자주 찾는 섹션으로 바로 이동하세요. 각 카드는 빠르게 시작할 수 있는 바로가기를 보여줍니다."
        },
        "about": {
          "label": "소개",
          "tagline": "목표, 이야기, 그리고 EduLab3D를 만드는 사람들.",
          "what_is": "EduLab3D란?",
          "what_is_desc": "우리의 존재 이유와 연구실 운영 방식.",
          "creators": "제작자",
          "creators_desc": "실험 뒤에 있는 학생들을 만나보세요."
        },
        "experiments": {
          "label": "실험",
          "tagline": "난이도와 주제별로 정리된 시뮬레이션.",
          "by_level": "난이도별",
          "by_level_desc": "초급, 중급, 고급 중 선택하세요.",
          "all": "모든 실험",
          "all_desc": "전체 카탈로그를 한 번에 둘러보세요."
        },
        "contact": {
          "label": "문의",
          "tagline": "도움을 받거나, 피드백을 공유하거나, 기여하세요.",
          "email": "이메일 지원",
          "github": "GitHub",
          "github_desc": "오픈 소스 저장소 및 이슈."
        }
      },
      "about_page": {
        "eyebrow": "팀 소개",
        "title": "차세대 과학자들에게 힘을 실어줍니다.",
        "lede": "EduLab3D는 학생들에 의해, 학생들을 위해 만들어진 오픈 소스 이니셔티브입니다. 우리의 미션은 인터랙티브 3D 시뮬레이션을 통해 누구나, 어디서나 고품질의 과학 교육을 접할 수 있게 하는 것입니다.",
        "story_title": "우리의 이야기",
        "story_p1": "간단한 질문에서 시작되었습니다: \"왜 과학 실험실은 그렇게 비쌀까?\" 우리는 많은 학교들이 학생들에게 실습 실험을 제공할 자원이 부족하다는 것을 깨달았습니다. 현대 웹 기술을 활용하여 우리는 비용 없이 실험실을 브라우저로 가져올 수 있습니다.",
        "story_p2": "작은 학교 프로젝트에서 시작된 것이 이 곳까지 오게 되었습니다. 우리는 시각적 학습이 복잡한 과학 개념을 이해하는 데 핵심이라고 믿습니다.",
        "involved_title": "참여하기",
        "involved_p": "우리는 항상 기여자를 찾고 있습니다! 개발자, 디자이너, 교사 등 누구에게나 우리 커뮤니티에 자리가 있습니다.",
        "contact_us": "문의하기"
      },
      "creators_page": {
        "eyebrow": "팀 소개",
        "title": "연구실 뒤의 주역들을 만나보세요.",
        "lede": "EduLab3D는 과학 교육을 접근하기 쉽고 흥미롭게 만들기 위해 헌신하는 열정적인 개발자들이 제공합니다.",
        "devlog": {
          "role": "UI 개발자",
          "desc": "시각적 경험과 인터페이스를 제작합니다. 모든 학생에게 직관적이고 반응이 빠르며 아름다운 연구실을 만드는 데 전념합니다."
        },
        "waxify": {
          "role": "시뮬레이션 개발자",
          "desc": "핵심 물리와 시뮬레이션 로직을 만듭니다. 정확성과 몰입감 있는 인터랙티브 실험에 집중합니다."
        },
        "discord": "디스코드"
      },
      "not_found": {
        "title": "404",
        "subtitle": "공허 속에서 길을 잃으셨나요?",
        "desc": "찾으시는 페이지가 블랙홀로 빨려 들어갔습니다.",
        "back_home": "안전한 곳으로 돌아가기"
      },
      "water_state": {
        "eyebrow": "물의 상태 실험실",
        "title": "온도와 압력을 조절하고 상태 변화를 관찰하세요.",
        "lede": "슬라이더를 움직일 때마다 덩어리와 실시간 지표가 즉시 반응합니다. 잠열, 삼중점, 압력솥이 더 높은 온도에서 끓는 이유를 함께 토론해 보세요.",
        "placeholder_pill": "교사용 안내 포함",
        "current_phase": "현재 상태",
        "density": "밀도",
        "energy": "에너지",
        "temperature": "온도",
        "pressure": "압력",
        "boiling_point": "끓는점",
        "phase_indicator": "상태 표시기는 슬라이더를 움직일 때마다 포화 곡선에서 다시 계산됩니다.",
        "browse_others": "다른 실험 둘러보기",
        "scene_hint": "Three.js 장면이 슬라이더 입력에 반응합니다.",
        "teacher_prompts": {
          "eyebrow": "교사용 질문",
          "title": "슬라이더 조작을 생각-짝-공유 활동으로 바꾸세요.",
          "tips": [
            "슬라이더로 상 경계를 넘나들며 학생들이 결과를 먼저 예측하게 하세요.",
            "100°C에서 잠시 멈추고 잠열을 토론하세요. 상이 바뀌는 동안 온도는 그대로입니다.",
            "압력을 1기압보다 높게 올리고 끓는점이 눈에 띄게 높아지는 것을 확인하세요."
          ]
        },
        "demo_nuggets": {
          "eyebrow": "시연 포인트",
          "title": "호기심이 커질 때 숫자를 활용하세요.",
          "facts": [
            "물의 삼중점은 0.01°C, 0.006기압입니다. 진공 챔버가 필요한 까다로운 조건이죠.",
            "기화 잠열은 약 2260 kJ/kg로, 융해 잠열(334 kJ/kg)보다 훨씬 큽니다.",
            "압력솥은 증기가 액체보다 훨씬 뜨거워질 때까지 생기지 않아 음식이 빨리 익습니다."
          ]
        },
        "phases": {
          "ice": {
            "label": "고체 (얼음)",
            "description": "수소 결합이 분자를 격자에 고정합니다. 진동이 느려지고 밀도가 높아지며 수증기는 거의 사라집니다."
          },
          "liquid": {
            "label": "액체",
            "description": "분자가 서로 미끄러지듯 움직입니다. 밀도가 최대가 되고 표면 장력이 모든 실험에서 중요한 역할을 합니다."
          },
          "vapor": {
            "label": "기체 (수증기)",
            "description": "입자가 멀리 흩어져 용기를 가득 채웁니다. 압력이 거동을 지배하고 대류 세포가 생깁니다."
          }
        }
      },
      "refraction_lab": {
        "title": "빛 굴절 탱크",
        "back_to_lab": "실험 목록으로",
        "drag_hint": "드래그로 회전 · 스크롤로 확대/축소",
        "incident_angle": "입사각",
        "medium_1": "매질 1 (위)",
        "medium_2": "매질 2 (아래)",
        "index_n": "굴절률 (n) =",
        "tir": "전반사",
        "simplified_note": "단순화된 모델: 반사광과 밝기는 교육용 근사치이며 전체 광선 추적이 아닙니다.",
        "materials": {
          "Air": "공기",
          "Water": "물",
          "Glass": "유리",
          "Diamond": "다이아몬드"
        }
      },
      "boyle_lab": {
        "title": "보일의 법칙 피스톤",
        "subtitle": "피스톤을 눌러 밀폐 용적을 조절하며 압력과 부피가 반비례함을 시각적으로 보여주세요.",
        "back_to_lab": "실험 목록으로",
        "drag_hint": "드래그로 회전 · 스크롤로 확대/축소",
        "piston_hint": "피스톤 머리를 위아래로 드래그하거나 슬라이더를 움직이세요.",
        "piston_label": "피스톤 위치",
        "length_readout": "{{value}} cm",
        "pressure_label": "압력",
        "pressure_value": "{{value}} 기압",
        "volume_label": "부피",
        "volume_value": "{{value}} mL",
        "molecules_caption": "용적이 줄어들수록 분자 속도가 빨라집니다.",
        "description": "온도를 일정하게 유지한 상태에서 압력을 두 배로 하면 부피가 절반이 되는 모습을 학생들과 함께 확인하세요."
      },
      "pendulum_lab": {
        "title": "진자 놀이터",
        "subtitle": "추를 들어 올리고 줄 길이를 조절해 주기가 어떻게 반응하는지 확인하세요. 질량은 에너지를 바꾸지만 박자는 바꾸지 않습니다.",
        "back_to_lab": "실험 목록으로",
        "drag_hint": "드래그로 회전 · 스크롤로 확대/축소",
        "length_label": "줄 길이",
        "length_value": "{{value}} m",
        "mass_label": "추 질량",
        "mass_value": "{{value}} kg",
        "period_label": "주기",
        "period_value": "{{value}} s",
        "total_energy_label": "총 에너지",
        "energy_value": "{{value}} J",
        "potential_label": "위치",
        "kinetic_label": "운동",
        "speed_label": "최대 속도",
        "speed_value": "{{value}} m/s",
        "mass_note": "주기는 길이와 중력에만 의존합니다. 무거운 추는 더 많은 에너지를 갖지만 같은 속도로 흔들립니다. 60°에서 놓는 것은 소각 근사 범위를 벗어나므로 표시값은 이상적인 주기입니다."
      },
      "orbit_lab": {
        "title": "행성 궤도 샌드박스",
        "subtitle": "행성을 원하는 궤도 반지름에 놓고 케플러 제3법칙이 공전 주기와 속도를 어떻게 정하는지 확인하세요.",
        "back_to_lab": "실험 목록으로",
        "drag_hint": "행성을 드래그해 궤도 변경 · 다른 곳을 드래그해 회전",
        "radius_label": "궤도 반지름",
        "radius_value": "{{value}} AU",
        "period_label": "공전 주기",
        "period_value": "{{value}} 년",
        "speed_label": "공전 속도",
        "speed_value": "{{value}} km/s",
        "drag_note": "파란 행성을 안쪽이나 바깥쪽으로 드래그하세요. 1 AU는 지구에서 태양까지의 거리이며, 주기는 태양 질량 별 주위의 원궤도를 가정합니다."
      },
      "circuits_lab": {
        "title": "미니 회로 빌더",
        "subtitle": "하나의 고리, 하나의 전류: 전구를 추가하고 전압을 올리면 모든 전구가 반응합니다.",
        "back_to_lab": "실험 목록으로",
        "drag_hint": "드래그로 회전 · 스크롤로 확대/축소",
        "voltage_label": "배터리 전압",
        "voltage_value": "{{value}} V",
        "bulbs_label": "직렬 전구 수",
        "switch_label": "스위치",
        "switch_on": "닫힘",
        "switch_off": "열림",
        "current_label": "전류",
        "current_value": "{{value}} A",
        "power_label": "전구당 전력",
        "power_value": "{{value}} W",
        "total_power_label": "총 전력",
        "series_note": "직렬 회로에서는 같은 전류가 모든 요소를 지납니다. 전구 하나가 6 Ω이므로 전구를 추가하면 저항이 커지고 전류가 줄어 모든 전구가 어두워집니다."
      },
      "tectonics_lab": {
        "title": "판 구조론 슬라이더",
        "subtitle": "경계 유형과 속도를 정하고 지질 시간을 진행해 지형이 만들어지는 모습을 보세요.",
        "back_to_lab": "실험 목록으로",
        "drag_hint": "드래그로 회전 · 스크롤로 확대/축소",
        "boundary_label": "경계 유형",
        "divergent": "발산",
        "convergent": "수렴",
        "transform": "변환",
        "divergent_desc": "판이 갈라집니다. 틈으로 마그마가 올라와 해령을 만들고, 새로운 해저가 양쪽으로 퍼집니다.",
        "convergent_desc": "판이 서로 밀어붙입니다. 밀도가 큰 판이 아래로 가라앉고 경계에 산맥이 솟아오릅니다.",
        "transform_desc": "판이 서로 스쳐 지나갑니다. 단층에 쌓인 응력이 지진으로 풀립니다.",
        "rate_label": "상대 속도",
        "rate_value": "{{value}} cm/년",
        "time_label": "경과 시간",
        "time_value": "{{value}} 백만 년",
        "displacement_label": "판 이동 거리",
        "displacement_value": "{{value}} km",
        "crust_age_label": "해저 나이",
        "age_value": "{{value}} 백만 년",
        "scale_note": "움직임은 예시적입니다. 화면 1단위 ≈ 400 km. 실제 판은 손톱이 자라는 속도로 움직이므로 시간 슬라이더가 수백만 년을 압축합니다."
      },
      "charles_lab": {
        "title": "샤를 법칙 피스톤",
        "subtitle": "압력을 일정하게 유지한 채 기체를 가열하면 피스톤이 절대 온도에 비례해 올라갑니다.",
        "back_to_lab": "실험 목록으로",
        "drag_hint": "드래그로 회전 · 스크롤로 확대/축소",
        "temperature_label": "기체 온도",
        "temperature_value": "{{value}} °C",
        "volume_label": "기체 부피",
        "volume_value": "{{value}} mL",
        "kelvin_label": "절대 온도",
        "kelvin_value": "{{value}} K",
        "constant_label": "V / T",
        "constant_value": "{{value}} mL/K",
        "note": "압력이 일정할 때 V/T는 일정하므로 기체를 가열하면 피스톤이 올라갑니다. 슬라이더는 부피가 0이 되는 절대 영도보다 50 °C 위에서 멈춥니다."
      },
      "buoyancy_lab": {
        "title": "뜨고 가라앉기: 부력 실험",
        "subtitle": "물체의 밀도와 유체를 정하세요. 물체의 밀도가 유체보다 작으면 뜹니다.",
        "back_to_lab": "실험 목록으로",
        "drag_hint": "드래그로 회전 · 스크롤로 확대/축소",
        "density_label": "물체의 밀도",
        "density_value": "{{value}} g/cm³",
        "fluid_label": "유체",
        "fluids": {
          "water": "물",
          "seawater": "바닷물",
          "oil": "식용유",
          "alcohol": "알코올"
        },
        "weight_label": "무게",
        "buoyant_label": "부력",
        "apparent_label": "겉보기 무게",
        "force_value": "{{value}} N",
        "state_label": "상태",
        "state_float": "뜬다",
        "state_sink": "가라앉는다",
        "state_neutral": "떠 있다",
        "note": "물체의 부피는 100 cm³로 고정되어 있고 g = 9.81 m/s²입니다. 뜨는 물체는 자신의 무게만큼, 가라앉는 물체는 전체 부피만큼 유체를 밀어냅니다."
      },
      "lens_lab": {
        "title": "볼록렌즈 상 실험",
        "subtitle": "물체를 초점 너머와 안쪽으로 옮기며 실상이 허상으로 바뀌는 모습을 관찰하세요.",
        "back_to_lab": "실험 목록으로",
        "drag_hint": "고정된 광선 도표 · 슬라이더로 조절",
        "focal_label": "초점 거리",
        "focal_value": "{{value}} cm",
        "object_label": "물체 거리",
        "object_value": "{{value}} cm",
        "image_distance_label": "상 거리",
        "image_distance_value": "{{value}} cm",
        "magnification_label": "배율",
        "magnification_value": "{{value}}배",
        "type_label": "상의 종류",
        "type_real": "실상 (도립)",
        "type_virtual": "허상 (정립)",
        "type_none": "초점에서는 상이 생기지 않음",
        "note": "얇은 렌즈 공식: 1/f = 1/v + 1/u. 물체가 초점보다 멀면 실상이 거꾸로 생기고, 초점보다 가까우면 허상이 바로 서고 커집니다."
      }
    }
  },
  ja: {
    translation: {
      "nav": {
        "experiments": "実験",
        "about": "概要",
        "creators": "クリエイター",
        "browse": "ブラウズ"
      },
      "home": {
        "title": "EduLab 3D",
        "subtitle": "インタラクティブな3D科学実験",
        "description": "ブラウザで直接、没入型の3Dシミュレーションを通じて物理学、化学、生物学を探求しましょう。",
        "start_experiment": "実験を始める",
        "view_all": "すべての実験を見る",
        "learn_more": "詳細",
        "welcome": "ようこそ"
      },
      "experiments": {
        "state-changes": {
          "title": "水の相転移",
          "summary": "温度と圧力を調整して、水が氷、液体、水蒸気の間でリアルタイムに変化する様子を観察します。"
        },
        "boyles-law": {
          "title": "ボイルの法則ピストン",
          "summary": "仮想シリンジを圧縮または拡張して、圧力と体積の反比例関係を確認します。"
        },
        "planet-orbits": {
          "title": "惑星軌道サンドボックス",
          "summary": "惑星をドラッグして軌道半径を調整し、周期と速度がリアルタイムでどのように反応するかを観察します。"
        },
        "pendulum-playground": {
          "title": "振り子遊び場",
          "summary": "長さと質量を変えて振り子の周期の変化を探り、位置エネルギーと運動エネルギーが入れ替わる様子を観察します。"
        },
        "refraction-lab": {
          "title": "光の屈折タンク",
          "summary": "浅いタンクの材料を交換して、屈折率がレーザービームをどのように曲げるかを視覚化します。"
        },
        "circuits-mini": {
          "title": "ミニ回路ビルダー",
          "summary": "電池と電球を直列につなぎ、スイッチを切り替えて電流と明るさの変化を確かめます。"
        },
        "plate-tectonics": {
          "title": "プレートテクトニクススライダー",
          "summary": "大陸プレートを近づけたり、すれ違わせたり、遠ざけたりして、海嶺、山脈、地震ができる様子を確認します。"
        },
        "charles-law": {
          "title": "シャルルの法則ピストン",
          "summary": "圧力を一定に保ち、気体を温めたり冷やしたりして、ピストンがシャルルの法則に従う様子を観察します。"
        },
        "buoyancy-lab": {
          "title": "浮くか沈むか：浮力ラボ",
          "summary": "物体の密度と液体を変えて、浮く・沈む・浮いたままになる理由を調べます。"
        },
        "lens-lab": {
          "title": "凸レンズの像ラボ",
          "summary": "焦点距離と物体距離を変えて、像の位置・大きさ・種類を読み取ります。"
        }
      },
      "common": {
        "level": "レベル",
        "duration": "所要時間",
        "focus": "トピック",
        "tags": "タグ",
        "beginner": "初級",
        "intermediate": "中級",
        "advanced": "上級",
        "webgl_unsupported": "このデバイスでは3Dシーンを表示できません。下のコントロールと数値は引き続き使用できます。"
      },
      "experiments_page": {
        "eyebrow": "ライブカタログ",
        "title": "好奇心旺盛な教室のための実験。",
        "lede": "レベル、トピック、概念でフィルタリングして、完璧な出発点を見つけましょう。すべてのシミュレーションには、ペース配分のヒント、印刷可能な実験ノート、組み込みの評価の瞬間が含まれています。",
        "search_label": "実験を検索",
        "search_placeholder": "「ボイルの法則」や「プラズマ」を検索",
        "matches": "件一致",
        "empty": "検索結果がありません。別の用語やトピックで検索してみてください。",
        "launch": "シミュレーション開始",
        "all": "すべて",
        "level_filter": "レベルで絞り込む",
        "focus_filter": "トピックで絞り込む",
        "coming_soon": "準備中"
      },
      "browser_menu": {
        "heading": {
          "eyebrow": "クイックナビ",
          "title": "ラボメニューを探索",
          "subtitle": "よく訪れるセクションへすぐ移動できます。各カードには素早く始められるショートカットがあります。"
        },
        "about": {
          "label": "概要",
          "tagline": "ミッション、ストーリー、そしてEduLab3Dを作る人々。",
          "what_is": "EduLab3Dとは？",
          "what_is_desc": "私たちの存在理由とラボの運営方法。",
          "creators": "クリエイター",
          "creators_desc": "実験の背後にいる学生たちに会いましょう。"
        },
        "experiments": {
          "label": "実験",
          "tagline": "難易度とトピック別に整理されたシミュレーション。",
          "by_level": "レベル別",
          "by_level_desc": "初級、中級、上級から選択してください。",
          "all": "すべての実験",
          "all_desc": "カタログ全体を一度に閲覧します。"
        },
        "contact": {
          "label": "お問い合わせ",
          "tagline": "助けを求めたり、フィードバックを共有したり、貢献したりします。",
          "email": "メールサポート",
          "github": "GitHub",
          "github_desc": "オープンソースのリポジトリとイシュー。"
        }
      },
      "about_page": {
        "eyebrow": "私たちについて",
        "title": "次世代の科学者に力を。",
        "lede": "EduLab3Dは、学生によって、学生のために作られたオープンソースのイニシアチブです。私たちの使命は、インタラクティブな3Dシミュレーションを通じて、誰でも、どこでも、高品質な科学教育にアクセスできるようにすることです。",
        "story_title": "私たちのストーリー",
        "story_p1": "それは単純な疑問から始まりました。「なぜ科学実験室はそんなに高価なのか？」私たちは、多くの学校が学生に実践的な実験を提供するリソースが不足していることに気づきました。現代のウェブ技術を活用することで、費用をかけずにラボをブラウザに持ち込むことができます。",
        "story_p2": "小さなハッカソンプロジェクトとして始まったものが、今では世界中の教室で使用されるプラットフォームに成長しました。私たちは、視覚的な学習が複雑な科学的概念を理解するための鍵であると信じています。",
        "involved_title": "参加する",
        "involved_p": "私たちは常に貢献者を探しています！開発者、デザイナー、教師など、誰にでも私たちのコミュニティに場所があります。",
        "contact_us": "お問い合わせ"
      },
      "creators_page": {
        "eyebrow": "チーム",
        "title": "ラボの背後にいる心に会う。",
        "lede": "EduLab3Dは、科学教育をアクセスしやすく魅力的なものにすることに専念する情熱的な開発者によって提供されています。",
        "devlog": {
          "role": "UI開発者",
          "desc": "視覚的な体験とインターフェースを作成します。すべての学生にとって直感的で、反応が良く、美しいラボを作ることに専念しています。"
        },
        "waxify": {
          "role": "シミュレーション開発者",
          "desc": "核となる物理とシミュレーションのロジックを構築します。正確さと没入感のあるインタラクティブ実験に注力しています。"
        },
        "discord": "Discord"
      },
      "not_found": {
        "title": "404",
        "subtitle": "虚空で迷子になりましたか？",
        "desc": "お探しの実験はブラックホールに吸い込まれました。",
        "back_home": "安全な場所に戻る"
      },
      "water_state": {
        "eyebrow": "水の状態ラボ",
        "title": "温度と圧力を変えて、相の変化を観察しよう。",
        "lede": "スライダーを動かすたびに、ブロブとライブ指標がすぐに反応します。潜熱、三重点、圧力鍋がより高温で沸騰する理由を話し合うのに最適です。",
        "placeholder_pill": "教師向けプロンプト付き",
        "current_phase": "現在の相",
        "density": "密度",
        "energy": "エネルギー",
        "temperature": "温度",
        "pressure": "圧力",
        "boiling_point": "沸点",
        "phase_indicator": "相の表示はスライダーを動かすたびに飽和曲線から再計算されます。",
        "browse_others": "他の実験を見る",
        "scene_hint": "Three.js のシーンがスライダーの入力に反応します。",
        "teacher_prompts": {
          "eyebrow": "教師向けプロンプト",
          "title": "スライダー操作をシンク・ペア・シェアのきっかけに。",
          "tips": [
            "スライダーで相の境界をまたぎ、結果を見せる前に生徒に予測させましょう。",
            "100°C で一時停止し、潜熱について話し合いましょう。相が変わる間、温度は一定です。",
            "圧力を 1 atm より高くして、沸点が目に見えて上昇することを確認しましょう。"
          ]
        },
        "demo_nuggets": {
          "eyebrow": "デモの豆知識",
          "title": "好奇心が高まったら数字で語りましょう。",
          "facts": [
            "水の三重点は 0.01°C、0.006 atm です。真空チャンバーが必要な難しい条件です。",
            "気化潜熱は約 2260 kJ/kg で、融解潜熱（334 kJ/kg）よりはるかに大きいです。",
            "圧力鍋では液体がもっと高温になるまで蒸気が生まれないため、調理が速くなります。"
          ]
        },
        "phases": {
          "ice": {
            "label": "固体（氷）",
            "description": "水素結合が分子を格子に固定します。振動が遅くなり、密度が上がり、蒸気はほとんど消えます。"
          },
          "liquid": {
            "label": "液体",
            "description": "分子が互いに滑り合います。密度が最大になり、表面張力がすべての実験で主役になります。"
          },
          "vapor": {
            "label": "気体（水蒸気）",
            "description": "粒子が離れ離れになり、容器を満たします。圧力が振る舞いを支配し、対流セルが生まれます。"
          }
        }
      },
      "refraction_lab": {
        "title": "光の屈折タンク",
        "back_to_lab": "実験一覧へ戻る",
        "drag_hint": "ドラッグで回転 ・ スクロールでズーム",
        "incident_angle": "入射角",
        "medium_1": "媒質1（上）",
        "medium_2": "媒質2（下）",
        "index_n": "屈折率 (n) =",
        "tir": "全反射",
        "simplified_note": "簡略化モデル：反射光と明るさは教育用の近似であり、完全な光線追跡ではありません。",
        "materials": {
          "Air": "空気",
          "Water": "水",
          "Glass": "ガラス",
          "Diamond": "ダイヤモンド"
        }
      },
      "boyle_lab": {
        "title": "ボイルの法則ピストン",
        "subtitle": "ピストンを動かして密閉シリンダーを圧縮・膨張させ、圧力と体積の反比例を一目で示します。",
        "back_to_lab": "実験一覧へ戻る",
        "drag_hint": "ドラッグで回転 ・ スクロールでズーム",
        "piston_hint": "ピストンヘッドを上下にドラッグするか、スライダーを動かしてください。",
        "piston_label": "ピストン位置",
        "length_readout": "{{value}} cm",
        "pressure_label": "圧力",
        "pressure_value": "{{value}} atm",
        "volume_label": "体積",
        "volume_value": "{{value}} mL",
        "molecules_caption": "容器が小さくなるほど粒子は速く弾みます。",
        "description": "温度を一定に保ったまま、圧力を変えると体積がどのように逆に変化するかを視覚的に体験できます。"
      },
      "pendulum_lab": {
        "title": "振り子遊び場",
        "subtitle": "おもりを上げて糸の長さを変え、周期の反応を見ましょう。質量はエネルギーを変えますが、テンポは変えません。",
        "back_to_lab": "実験一覧へ戻る",
        "drag_hint": "ドラッグで回転 ・ スクロールでズーム",
        "length_label": "糸の長さ",
        "length_value": "{{value}} m",
        "mass_label": "おもりの質量",
        "mass_value": "{{value}} kg",
        "period_label": "周期",
        "period_value": "{{value}} 秒",
        "total_energy_label": "全エネルギー",
        "energy_value": "{{value}} J",
        "potential_label": "位置",
        "kinetic_label": "運動",
        "speed_label": "最大速度",
        "speed_value": "{{value}} m/s",
        "mass_note": "周期は長さと重力だけで決まります。重いおもりはより多くのエネルギーを持ちますが、同じ速さで揺れます。60°からのリリースは小角近似の範囲外なので、表示は理想的な周期です。"
      },
      "orbit_lab": {
        "title": "惑星軌道サンドボックス",
        "subtitle": "惑星を好きな軌道半径に置き、ケプラーの第3法則が公転周期と速度を決める様子を見ましょう。",
        "back_to_lab": "実験一覧へ戻る",
        "drag_hint": "惑星をドラッグして軌道を変更 ・ それ以外をドラッグして回転",
        "radius_label": "軌道半径",
        "radius_value": "{{value}} AU",
        "period_label": "公転周期",
        "period_value": "{{value}} 年",
        "speed_label": "公転速度",
        "speed_value": "{{value}} km/s",
        "drag_note": "青い惑星を内側や外側へドラッグしてください。1 AU は地球から太陽までの距離で、周期は太陽質量の恒星を回る円軌道を仮定しています。"
      },
      "circuits_lab": {
        "title": "ミニ回路ビルダー",
        "subtitle": "ひとつのループ、ひとつの電流。電球を増やし電圧を上げると、すべての電球が応答します。",
        "back_to_lab": "実験一覧へ戻る",
        "drag_hint": "ドラッグで回転 ・ スクロールでズーム",
        "voltage_label": "電池の電圧",
        "voltage_value": "{{value}} V",
        "bulbs_label": "直列の電球",
        "switch_label": "スイッチ",
        "switch_on": "閉",
        "switch_off": "開",
        "current_label": "電流",
        "current_value": "{{value}} A",
        "power_label": "電球あたりの電力",
        "power_value": "{{value}} W",
        "total_power_label": "合計電力",
        "series_note": "直列回路では同じ電流がすべての素子を流れます。各電球は 6 Ω なので、電球を増やすと抵抗が増え、電流が減り、すべての電球が暗くなります。"
      },
      "tectonics_lab": {
        "title": "プレートテクトニクススライダー",
        "subtitle": "境界の種類と速度を決め、地質時間を進めて地形ができる様子を見ましょう。",
        "back_to_lab": "実験一覧へ戻る",
        "drag_hint": "ドラッグで回転 ・ スクロールでズーム",
        "boundary_label": "境界の種類",
        "divergent": "発散",
        "convergent": "収束",
        "transform": "トランスフォーム",
        "divergent_desc": "プレートが離れていきます。隙間からマグマが上がって中央海嶺を作り、新しい海底が両側へ広がります。",
        "convergent_desc": "プレートが押し合います。密度の高いプレートが下に沈み込み、境界に山脈が持ち上がります。",
        "transform_desc": "プレートがすれ違います。断層にたまった応力が地震として解放されます。",
        "rate_label": "相対速度",
        "rate_value": "{{value}} cm/年",
        "time_label": "経過時間",
        "time_value": "{{value}} 百万年",
        "displacement_label": "プレートの移動距離",
        "displacement_value": "{{value}} km",
        "crust_age_label": "海底の年代",
        "age_value": "{{value}} 百万年",
        "scale_note": "動きは模式的なものです。シーン1単位 ≈ 400 km。実際のプレートは爪が伸びる速さで動くため、時間スライダーは数百万年を圧縮しています。"
      },
      "charles_lab": {
        "title": "シャルルの法則ピストン",
        "subtitle": "圧力を一定に保ったまま気体を温めると、ピストンは絶対温度に比例して上がります。",
        "back_to_lab": "実験一覧へ戻る",
        "drag_hint": "ドラッグで回転 ・ スクロールでズーム",
        "temperature_label": "気体の温度",
        "temperature_value": "{{value}} °C",
        "volume_label": "気体の体積",
        "volume_value": "{{value}} mL",
        "kelvin_label": "絶対温度",
        "kelvin_value": "{{value}} K",
        "constant_label": "V / T",
        "constant_value": "{{value}} mL/K",
        "note": "圧力が一定なら V/T は一定です。気体を温めるとピストンが上がります。スライダーは体積が 0 になる絶対零度より 50 °C 上で止まります。"
      },
      "buoyancy_lab": {
        "title": "浮くか沈むか：浮力ラボ",
        "subtitle": "物体の密度と液体を選びます。密度が液体より小さいと浮きます。",
        "back_to_lab": "実験一覧へ戻る",
        "drag_hint": "ドラッグで回転 ・ スクロールでズーム",
        "density_label": "物体の密度",
        "density_value": "{{value}} g/cm³",
        "fluid_label": "液体",
        "fluids": {
          "water": "水",
          "seawater": "海水",
          "oil": "油",
          "alcohol": "アルコール"
        },
        "weight_label": "重さ",
        "buoyant_label": "浮力",
        "apparent_label": "見かけの重さ",
        "force_value": "{{value}} N",
        "state_label": "状態",
        "state_float": "浮く",
        "state_sink": "沈む",
        "state_neutral": "浮いたまま",
        "note": "物体の体積は 100 cm³、g = 9.81 m/s² です。浮く物体は自分の重さの分だけ、沈む物体は全体積の分だけ液体を押しのけます。"
      },
      "lens_lab": {
        "title": "凸レンズの像ラボ",
        "subtitle": "物体を焦点の外と内に動かし、実像が虚像に変わる様子を観察します。",
        "back_to_lab": "実験一覧へ戻る",
        "drag_hint": "固定した光線図 ・ スライダーで操作",
        "focal_label": "焦点距離",
        "focal_value": "{{value}} cm",
        "object_label": "物体距離",
        "object_value": "{{value}} cm",
        "image_distance_label": "像の距離",
        "image_distance_value": "{{value}} cm",
        "magnification_label": "倍率",
        "magnification_value": "{{value}}倍",
        "type_label": "像の種類",
        "type_real": "実像（倒立）",
        "type_virtual": "虚像（正立）",
        "type_none": "焦点では像ができない",
        "note": "薄レンズの式：1/f = 1/v + 1/u。物体が焦点より遠いと実像が倒立してでき、焦点より近いと虚像が正立して大きくなります。"
      }
    }
  },
  zh: {
    translation: {
      "nav": {
        "experiments": "实验",
        "about": "关于",
        "creators": "创作者",
        "browse": "浏览"
      },
      "home": {
        "title": "EduLab 3D",
        "subtitle": "交互式3D科学实验",
        "description": "直接在浏览器中通过沉浸式3D模拟探索物理、化学和生物学。",
        "start_experiment": "开始实验",
        "view_all": "查看所有实验",
        "learn_more": "了解更多",
        "welcome": "欢迎登船"
      },
      "experiments": {
        "state-changes": {
          "title": "水的三态变化",
          "summary": "调节温度和压力，实时观察水在冰、液体和蒸汽之间的变化。"
        },
        "boyles-law": {
          "title": "波义耳定律活塞",
          "summary": "压缩或扩展虚拟注射器，观察压力和体积之间的反比关系。"
        },
        "planet-orbits": {
          "title": "行星轨道沙盒",
          "summary": "拖动行星调整轨道半径，实时观察周期和速度如何响应。"
        },
        "pendulum-playground": {
          "title": "摆锤游乐场",
          "summary": "调整长度和质量，观察摆的周期如何变化，并看势能与动能如何相互转化。"
        },
        "refraction-lab": {
          "title": "光折射水槽",
          "summary": "在浅水槽中更换材料，可视化折射率如何弯曲激光束。"
        },
        "circuits-mini": {
          "title": "迷你电路构建器",
          "summary": "把电池和灯泡串联起来，切换开关，观察电流和亮度的变化。"
        },
        "plate-tectonics": {
          "title": "板块构造滑块",
          "summary": "让大陆板块相向、错动或分离，观察海岭、山脉和地震的形成。"
        },
        "charles-law": {
          "title": "查理定律活塞",
          "summary": "在压强不变时加热或冷却气体，观察活塞如何遵循查理定律。"
        },
        "buoyancy-lab": {
          "title": "浮与沉：浮力实验",
          "summary": "改变物块密度和液体，观察物体为什么上浮、下沉或悬浮。"
        },
        "lens-lab": {
          "title": "凸透镜成像实验",
          "summary": "设置焦距和物距，读取像的位置、大小和类型。"
        }
      },
      "common": {
        "level": "难度",
        "duration": "时长",
        "focus": "主题",
        "tags": "标签",
        "beginner": "初级",
        "intermediate": "中级",
        "advanced": "高级",
        "webgl_unsupported": "此设备无法显示3D场景。下方的控件和读数仍然可用。"
      },
      "experiments_page": {
        "eyebrow": "实时目录",
        "title": "为充满好奇心的课堂打造的实验。",
        "lede": "按难度、主题或概念筛选，找到完美的起点。每个模拟都包含进度提示、可打印的实验笔记和内置的评估时刻。",
        "search_label": "搜索实验",
        "search_placeholder": "尝试搜索“波义耳定律”或“等离子体”",
        "matches": "个匹配",
        "empty": "暂无匹配的实验。尝试其他术语或主题。",
        "launch": "启动模拟",
        "all": "全部",
        "level_filter": "按难度筛选",
        "focus_filter": "按主题筛选",
        "coming_soon": "敬请期待"
      },
      "browser_menu": {
        "heading": {
          "eyebrow": "快速导航",
          "title": "浏览实验室菜单",
          "subtitle": "直接跳转到您最常访问的板块。每张卡片都提供快捷入口，让您更快开始。"
        },
        "about": {
          "label": "关于",
          "tagline": "使命、故事以及构建EduLab3D的人们。",
          "what_is": "什么是EduLab3D？",
          "what_is_desc": "我们存在的原因以及实验室的运作方式。",
          "creators": "创作者",
          "creators_desc": "认识实验背后的学生们。"
        },
        "experiments": {
          "label": "实验",
          "tagline": "按难度和主题分组的精选模拟。",
          "by_level": "按难度",
          "by_level_desc": "选择初级、中级或高级。",
          "all": "所有实验",
          "all_desc": "一次浏览完整目录。"
        },
        "contact": {
          "label": "联系",
          "tagline": "获取帮助、分享反馈或做出贡献。",
          "email": "邮件支持",
          "github": "GitHub",
          "github_desc": "开源仓库与问题反馈。"
        }
      },
      "about_page": {
        "eyebrow": "关于我们",
        "title": "赋能下一代科学家。",
        "lede": "EduLab3D是一个由学生建立、为学生服务的开源计划。我们的使命是通过交互式3D模拟，让任何人、在任何地方都能获得高质量的科学教育。",
        "story_title": "我们的故事",
        "story_p1": "一切始于一个简单的问题：“为什么科学实验室这么贵？”我们意识到许多学校缺乏为学生提供动手实验的资源。利用现代网络技术，我们可以免费将实验室带到浏览器中。",
        "story_p2": "最初的一个小型黑客马拉松项目现已发展成为世界各地课堂使用的平台。我们相信视觉学习是理解复杂科学概念的关键。",
        "involved_title": "参与其中",
        "involved_p": "我们一直在寻找贡献者！无论您是开发人员、设计师还是教师，我们的社区都有您的位置。",
        "contact_us": "联系我们"
      },
      "creators_page": {
        "eyebrow": "团队",
        "title": "认识实验室背后的头脑。",
        "lede": "EduLab3D由致力于让科学教育变得易于获取和引人入胜的热情开发人员为您呈现。",
        "devlog": {
          "role": "UI开发人员",
          "desc": "打造视觉体验和界面。致力于为每位学生制作直观、响应迅速且美观的实验室。"
        },
        "waxify": {
          "role": "模拟开发人员",
          "desc": "构建核心物理与模拟逻辑。专注于准确性和打造沉浸式的交互实验。"
        },
        "discord": "Discord"
      },
      "not_found": {
        "title": "404",
        "subtitle": "迷失在虚空中？",
        "desc": "您寻找的实验已飘入黑洞。",
        "back_home": "返回安全地带"
      },
      "water_state": {
        "eyebrow": "水的状态实验室",
        "title": "调节温度和压力，观察相态变化。",
        "lede": "每次移动滑块，水球和实时指标都会立即响应。用它来讨论潜热、三相点，以及高压锅为什么能在更高温度下沸腾。",
        "placeholder_pill": "包含教师引导提示",
        "current_phase": "当前相态",
        "density": "密度",
        "energy": "能量",
        "temperature": "温度",
        "pressure": "压力",
        "boiling_point": "沸点",
        "phase_indicator": "相态指示器会随每次滑块移动根据饱和曲线重新计算。",
        "browse_others": "浏览其他实验",
        "scene_hint": "Three.js 场景会响应您的滑块输入。",
        "teacher_prompts": {
          "eyebrow": "教师提示",
          "title": "把滑块操作变成思考—配对—分享的时刻。",
          "tips": [
            "用滑块跨越相边界，让学生先预测再揭晓结果。",
            "在 100°C 暂停，讨论潜热——相变时温度保持不变。",
            "把压力调到 1 atm 以上，突出显示沸点明显升高。"
          ]
        },
        "demo_nuggets": {
          "eyebrow": "演示要点",
          "title": "当好奇心高涨时，用数字说话。",
          "facts": [
            "水的三相点位于 0.01°C 和 0.006 atm——需要真空舱才能实现的苛刻条件。",
            "汽化潜热约为 2260 kJ/kg，远大于熔化潜热（334 kJ/kg）。",
            "高压锅能快速烹饪，是因为液体必须变得更热，蒸汽才能形成。"
          ]
        },
        "phases": {
          "ice": {
            "label": "固态（冰）",
            "description": "氢键把分子锁定在晶格中。振动减慢，密度升高，蒸汽几乎消失。"
          },
          "liquid": {
            "label": "液态",
            "description": "分子彼此滑动。密度达到峰值，表面张力在每个实验中都扮演主角。"
          },
          "vapor": {
            "label": "气态（水蒸气）",
            "description": "粒子四散分离，充满容器。压力主导行为，对流单元开始形成。"
          }
        }
      },
      "refraction_lab": {
        "title": "光折射水槽",
        "back_to_lab": "返回实验目录",
        "drag_hint": "拖动旋转 · 滚动缩放",
        "incident_angle": "入射角",
        "medium_1": "介质 1（上）",
        "medium_2": "介质 2（下）",
        "index_n": "折射率 (n) =",
        "tir": "全内反射",
        "simplified_note": "简化模型：反射光束和亮度为教学近似值，并非完整的光线追踪。",
        "materials": {
          "Air": "空气",
          "Water": "水",
          "Glass": "玻璃",
          "Diamond": "钻石"
        }
      },
      "boyle_lab": {
        "title": "波义耳定律活塞",
        "subtitle": "滑动活塞来压缩或扩张密闭气缸，直观展示压力与体积的反比关系。",
        "back_to_lab": "返回实验目录",
        "drag_hint": "拖动旋转 · 滚轮缩放",
        "piston_hint": "上下拖动活塞头，或移动滑块。",
        "piston_label": "活塞位置",
        "length_readout": "{{value}} cm",
        "pressure_label": "压力",
        "pressure_value": "{{value}} atm",
        "volume_label": "体积",
        "volume_value": "{{value}} mL",
        "molecules_caption": "腔体越小，分子的弹跳速度越快。",
        "description": "在温度恒定的情况下说明压力加倍时体积减半，让学生直观感受 PV=常数。"
      },
      "pendulum_lab": {
        "title": "摆锤游乐场",
        "subtitle": "抬起摆球、改变绳长，观察周期的变化。质量改变能量，但不改变节奏。",
        "back_to_lab": "返回实验目录",
        "drag_hint": "拖动旋转 · 滚轮缩放",
        "length_label": "绳长",
        "length_value": "{{value}} m",
        "mass_label": "摆球质量",
        "mass_value": "{{value}} kg",
        "period_label": "周期",
        "period_value": "{{value}} 秒",
        "total_energy_label": "总能量",
        "energy_value": "{{value}} J",
        "potential_label": "势能",
        "kinetic_label": "动能",
        "speed_label": "最大速度",
        "speed_value": "{{value}} m/s",
        "mass_note": "周期只取决于绳长和重力；更重的摆球能量更大，但摆动节奏相同。60° 释放超出小角度近似，因此读数显示的是理想周期。"
      },
      "orbit_lab": {
        "title": "行星轨道沙盒",
        "subtitle": "把行星放在任意轨道半径上，观察开普勒第三定律如何决定公转周期和速度。",
        "back_to_lab": "返回实验目录",
        "drag_hint": "拖动行星改变轨道 · 拖动其他区域旋转",
        "radius_label": "轨道半径",
        "radius_value": "{{value}} AU",
        "period_label": "公转周期",
        "period_value": "{{value}} 年",
        "speed_label": "公转速度",
        "speed_value": "{{value}} km/s",
        "drag_note": "向内外拖动蓝色行星。1 AU 是地球到太阳的距离；周期按绕太阳质量恒星的圆轨道计算。"
      },
      "circuits_lab": {
        "title": "迷你电路构建器",
        "subtitle": "一个回路，一股电流：增加灯泡、提高电压，看每个灯泡如何响应。",
        "back_to_lab": "返回实验目录",
        "drag_hint": "拖动旋转 · 滚轮缩放",
        "voltage_label": "电池电压",
        "voltage_value": "{{value}} V",
        "bulbs_label": "串联灯泡数",
        "switch_label": "开关",
        "switch_on": "闭合",
        "switch_off": "断开",
        "current_label": "电流",
        "current_value": "{{value}} A",
        "power_label": "每个灯泡功率",
        "power_value": "{{value}} W",
        "total_power_label": "总功率",
        "series_note": "串联回路中，各元件的电流相同。每个灯泡为 6 Ω，增加灯泡会提高电阻、降低电流，所有灯泡都会变暗。"
      },
      "tectonics_lab": {
        "title": "板块构造滑块",
        "subtitle": "选择边界类型与速度，推进地质时间，看地貌如何形成。",
        "back_to_lab": "返回实验目录",
        "drag_hint": "拖动旋转 · 滚轮缩放",
        "boundary_label": "边界类型",
        "divergent": "离散",
        "convergent": "汇聚",
        "transform": "转换",
        "divergent_desc": "板块相互分离。岩浆从裂隙上升形成洋中脊，新的海底向两侧扩张。",
        "convergent_desc": "板块相互挤压。密度较大的板块俯冲到下方，边界处隆起山脉。",
        "transform_desc": "板块相互错动。断层积累并释放应力，形成地震。",
        "rate_label": "相对速度",
        "rate_value": "{{value}} 厘米/年",
        "time_label": "经过时间",
        "time_value": "{{value}} 百万年",
        "displacement_label": "板块位移",
        "displacement_value": "{{value}} km",
        "crust_age_label": "海底年龄",
        "age_value": "{{value}} 百万年",
        "scale_note": "运动为示意：1 个场景单位 ≈ 400 km。真实板块以指甲生长的速度移动，因此时间滑块压缩了数百万年。"
      },
      "charles_lab": {
        "title": "查理定律活塞",
        "subtitle": "保持压强不变，加热气体，活塞会随绝对温度成正比上升。",
        "back_to_lab": "返回实验目录",
        "drag_hint": "拖动旋转 · 滚轮缩放",
        "temperature_label": "气体温度",
        "temperature_value": "{{value}} °C",
        "volume_label": "气体体积",
        "volume_value": "{{value}} mL",
        "kelvin_label": "绝对温度",
        "kelvin_value": "{{value}} K",
        "constant_label": "V / T",
        "constant_value": "{{value}} mL/K",
        "note": "压强一定时 V/T 不变，所以气体受热时活塞上升。滑块停在绝对零度以上 50 °C，那里体积才会变为零。"
      },
      "buoyancy_lab": {
        "title": "浮与沉：浮力实验",
        "subtitle": "设置物块密度并选择液体。密度小于液体时物块上浮。",
        "back_to_lab": "返回实验目录",
        "drag_hint": "拖动旋转 · 滚轮缩放",
        "density_label": "物块密度",
        "density_value": "{{value}} g/cm³",
        "fluid_label": "液体",
        "fluids": {
          "water": "水",
          "seawater": "海水",
          "oil": "油",
          "alcohol": "酒精"
        },
        "weight_label": "重力",
        "buoyant_label": "浮力",
        "apparent_label": "视重",
        "force_value": "{{value}} N",
        "state_label": "状态",
        "state_float": "上浮",
        "state_sink": "下沉",
        "state_neutral": "悬浮",
        "note": "物块体积固定为 100 cm³，g = 9.81 m/s²。上浮的物块排开与自身重力相等的液体；下沉的物块排开全部体积。"
      },
      "lens_lab": {
        "title": "凸透镜成像实验",
        "subtitle": "把物体移过焦点，观察实像如何变成虚像。",
        "back_to_lab": "返回实验目录",
        "drag_hint": "固定光路图 · 用滑块调节",
        "focal_label": "焦距",
        "focal_value": "{{value}} cm",
        "object_label": "物距",
        "object_value": "{{value}} cm",
        "image_distance_label": "像距",
        "image_distance_value": "{{value}} cm",
        "magnification_label": "放大率",
        "magnification_value": "{{value}}×",
        "type_label": "像的类型",
        "type_real": "实像（倒立）",
        "type_virtual": "虚像（正立）",
        "type_none": "焦点处不成像",
        "note": "薄透镜公式：1/f = 1/v + 1/u。物体在焦点外成倒立实像，在焦点内成正立放大的虚像。"
      }
    }
  },
  es: {
    translation: {
      "nav": {
        "experiments": "Experimentos",
        "about": "Acerca de",
        "creators": "Creadores",
        "browse": "Explorar"
      },
      "home": {
        "title": "EduLab 3D",
        "subtitle": "Experimentos de Ciencia 3D Interactivos",
        "description": "Explora física, química y biología a través de simulaciones 3D inmersivas directamente en tu navegador.",
        "start_experiment": "Iniciar Experimento",
        "view_all": "Ver Todos los Experimentos",
        "learn_more": "Saber Más",
        "welcome": "Bienvenido a bordo"
      },
      "experiments": {
        "state-changes": {
          "title": "Cambios de Estado del Agua",
          "summary": "Ajusta la temperatura y la presión para observar cómo el agua cambia entre hielo, líquido y vapor en tiempo real."
        },
        "boyles-law": {
          "title": "Pistón de la Ley de Boyle",
          "summary": "Comprime o expande una jeringa virtual para ver la relación inversa entre presión y volumen."
        },
        "planet-orbits": {
          "title": "Caja de Arena de Órbitas Planetarias",
          "summary": "Arrastra planetas para ajustar el radio orbital y observa cómo responden el período y la velocidad en tiempo real."
        },
        "pendulum-playground": {
          "title": "Patio de Péndulos",
          "summary": "Ajusta la longitud y la masa para ver cómo cambia el período del péndulo y observa cómo la energía pasa de potencial a cinética."
        },
        "refraction-lab": {
          "title": "Tanque de Refracción de Luz",
          "summary": "Intercambia materiales en un tanque poco profundo para visualizar cómo los índices de refracción doblan un rayo láser."
        },
        "circuits-mini": {
          "title": "Mini Constructor de Circuitos",
          "summary": "Conecta baterías y bombillas en serie, acciona el interruptor y observa cómo responden la corriente y el brillo."
        },
        "plate-tectonics": {
          "title": "Deslizador de Tectónica de Placas",
          "summary": "Desliza placas continentales una hacia la otra, rozándolas o alejándolas para ver formarse crestas, montañas y terremotos."
        },
        "charles-law": {
          "title": "Pistón de la Ley de Charles",
          "summary": "Calienta y enfría un gas a presión constante y observa cómo el pistón sigue la ley de Charles."
        },
        "buoyancy-lab": {
          "title": "Flota o se hunde: laboratorio de flotación",
          "summary": "Cambia la densidad del bloque y el fluido para ver por qué flota, se hunde o queda suspendido."
        },
        "lens-lab": {
          "title": "Laboratorio de imágenes con lente convexa",
          "summary": "Ajusta la distancia focal y la distancia del objeto, y lee la posición, el tamaño y el tipo de imagen."
        }
      },
      "common": {
        "level": "Nivel",
        "duration": "Duración",
        "focus": "Enfoque",
        "tags": "Etiquetas",
        "beginner": "Principiante",
        "intermediate": "Intermedio",
        "advanced": "Avanzado",
        "webgl_unsupported": "Este dispositivo no puede mostrar la escena 3D. Los controles y datos de abajo siguen funcionando."
      },
      "experiments_page": {
        "eyebrow": "Catálogo en vivo",
        "title": "Experimentos creados para aulas curiosas.",
        "lede": "Filtra por nivel, enfoque temático o concepto para encontrar el punto de partida perfecto. Cada simulación incluye consejos de ritmo, notas de laboratorio imprimibles y momentos de evaluación integrados.",
        "search_label": "Buscar experimentos",
        "search_placeholder": "Prueba “Ley de Boyle” o “plasma”",
        "matches": "coincidencias",
        "empty": "Ningún experimento coincide con esa búsqueda todavía. Prueba con otro término o área de enfoque.",
        "launch": "Lanzar simulación",
        "all": "Todos",
        "level_filter": "Filtrar por nivel",
        "focus_filter": "Filtrar por materia",
        "coming_soon": "Próximamente"
      },
      "browser_menu": {
        "heading": {
          "eyebrow": "Navegación rápida",
          "title": "Explora el menú del laboratorio",
          "subtitle": "Salta a las secciones que más visitas. Cada tarjeta muestra atajos para empezar más rápido."
        },
        "about": {
          "label": "Acerca de",
          "tagline": "Misión, historia y los humanos construyendo EduLab3D.",
          "what_is": "¿Qué es EduLab3D?",
          "what_is_desc": "Por qué existimos y cómo funciona el laboratorio.",
          "creators": "Creadores",
          "creators_desc": "Conoce a los estudiantes detrás de los experimentos."
        },
        "experiments": {
          "label": "Experimentos",
          "tagline": "Simulaciones seleccionadas agrupadas por dificultad y tema.",
          "by_level": "Por nivel",
          "by_level_desc": "Elige Principiante, Intermedio o Avanzado.",
          "all": "Todos los experimentos",
          "all_desc": "Explora el catálogo completo de una vez."
        },
        "contact": {
          "label": "Contacto",
          "tagline": "Obtén ayuda, comparte comentarios o contribuye.",
          "email": "Soporte por correo",
          "github": "GitHub",
          "github_desc": "Repositorio e incidencias de código abierto."
        }
      },
      "about_page": {
        "eyebrow": "Sobre Nosotros",
        "title": "Empoderando a la próxima generación de científicos.",
        "lede": "EduLab3D es una iniciativa de código abierto construida por estudiantes, para estudiantes. Nuestra misión es hacer que la educación científica de alta calidad sea accesible para todos, en cualquier lugar, a través de simulaciones 3D interactivas.",
        "story_title": "Nuestra Historia",
        "story_p1": "Comenzó con una pregunta simple: \"¿Por qué son tan caros los laboratorios de ciencias?\" Nos dimos cuenta de que muchas escuelas carecen de los recursos para proporcionar experimentos prácticos a sus estudiantes. Aprovechando las tecnologías web modernas, podemos llevar el laboratorio al navegador, de forma gratuita.",
        "story_p2": "Lo que comenzó como un pequeño proyecto de hackathon se ha convertido en una plataforma utilizada por aulas de todo el mundo. Creemos que el aprendizaje visual es clave para comprender conceptos científicos complejos.",
        "involved_title": "Involúcrate",
        "involved_p": "¡Siempre estamos buscando colaboradores! Ya seas desarrollador, diseñador o maestro, hay un lugar para ti en nuestra comunidad.",
        "contact_us": "Contáctanos"
      },
      "creators_page": {
        "eyebrow": "El Equipo",
        "title": "Conoce a las mentes detrás del laboratorio.",
        "lede": "EduLab3D es presentado por desarrolladores apasionados dedicados a hacer que la educación científica sea accesible y atractiva.",
        "devlog": {
          "role": "Desarrollador UI",
          "desc": "Creando la experiencia visual y la interfaz. Dedicado a hacer que el laboratorio sea intuitivo, receptivo y hermoso para cada estudiante."
        },
        "waxify": {
          "role": "Desarrollador de simulación",
          "desc": "Construyendo la física y la lógica de simulación. Centrado en la precisión y en crear experimentos interactivos inmersivos."
        },
        "discord": "Discord"
      },
      "not_found": {
        "title": "404",
        "subtitle": "¿Perdido en el vacío?",
        "desc": "El experimento que buscas ha drifted hacia un agujero negro.",
        "back_home": "Regresar a la seguridad"
      },
      "water_state": {
        "eyebrow": "Laboratorio de estados del agua",
        "title": "Ajusta la temperatura y la presión, observa la fase responder.",
        "lede": "El alumnado ve una respuesta inmediata en la masa y en las métricas en vivo cada vez que mueves la temperatura o la presión. Úsalo para debatir el calor latente, el punto triple o por qué las ollas a presión hierven más alto.",
        "placeholder_pill": "Incluye preguntas guía para docentes",
        "current_phase": "Fase actual",
        "density": "Densidad",
        "energy": "Energía",
        "temperature": "Temperatura",
        "pressure": "Presión",
        "boiling_point": "Punto de ebullición",
        "phase_indicator": "El indicador de fase se recalcula desde la curva de saturación con cada movimiento del control.",
        "browse_others": "Explorar otros experimentos",
        "scene_hint": "La escena de Three.js responde a tus controles.",
        "teacher_prompts": {
          "eyebrow": "Preguntas para docentes",
          "title": "Convierte el ajuste de controles en un momento de pensar-compartir.",
          "tips": [
            "Usa los controles para cruzar el límite de fase y pide al alumnado que prediga antes de revelar.",
            "Pausa a 100°C para hablar del calor latente: la temperatura se mantiene mientras cambia la fase.",
            "Sube la presión por encima de 1 atm y destaca cómo sube el punto de ebullición."
          ]
        },
        "demo_nuggets": {
          "eyebrow": "Datos para la demo",
          "title": "Apóyate en los números cuando crezca la curiosidad.",
          "facts": [
            "El punto triple del agua está a 0.01°C y 0.006 atm: una situación difícil que requiere cámaras de vacío.",
            "El calor latente de vaporización ronda los 2260 kJ/kg, mucho mayor que el de fusión (334 kJ/kg).",
            "La cocción a presión funciona porque el vapor no se forma hasta que el líquido se calienta mucho más."
          ]
        },
        "phases": {
          "ice": {
            "label": "Sólido (hielo)",
            "description": "Los enlaces de hidrógeno fijan las moléculas en una red. Las vibraciones se ralentizan, la densidad sube y el vapor casi desaparece."
          },
          "liquid": {
            "label": "Líquido",
            "description": "Las moléculas se deslizan unas sobre otras; la densidad alcanza su máximo y la tensión superficial protagoniza cada demo."
          },
          "vapor": {
            "label": "Gas (vapor)",
            "description": "Las partículas se separan y llenan el recipiente. La presión domina el comportamiento y aparecen celdas de convección."
          }
        }
      },
      "refraction_lab": {
        "title": "Tanque de Refracción de Luz",
        "back_to_lab": "Volver al catálogo",
        "drag_hint": "Arrastra para orbitar · Haz scroll para acercar",
        "incident_angle": "Ángulo de incidencia",
        "medium_1": "Medio 1 (arriba)",
        "medium_2": "Medio 2 (abajo)",
        "index_n": "Índice (n) =",
        "tir": "Reflexión total interna",
        "simplified_note": "Modelo simplificado: el haz reflejado y el brillo son aproximaciones didácticas, no un trazado de rayos completo.",
        "materials": {
          "Air": "Aire",
          "Water": "Agua",
          "Glass": "Vidrio",
          "Diamond": "Diamante"
        }
      },
      "boyle_lab": {
        "title": "Pistón de la Ley de Boyle",
        "subtitle": "Mueve el pistón para comprimir o expandir una cámara sellada y mostrar cómo la presión y el volumen se comportan de manera inversa.",
        "back_to_lab": "Volver al catálogo",
        "drag_hint": "Arrastra para orbitar · Haz scroll para acercar",
        "piston_hint": "Arrastra el cabezal del pistón hacia arriba o abajo, o mueve el control.",
        "piston_label": "Posición del pistón",
        "length_readout": "{{value}} cm",
        "pressure_label": "Presión",
        "pressure_value": "{{value}} atm",
        "volume_label": "Volumen",
        "volume_value": "{{value}} mL",
        "molecules_caption": "Cuando reduces el volumen, las moléculas rebotan con más energía.",
        "description": "Mantén la temperatura constante y deja que los estudiantes vean que duplicar la presión reduce la mitad del volumen: PV se mantiene constante."
      },
      "pendulum_lab": {
        "title": "Patio de Péndulos",
        "subtitle": "Levanta el péndulo, ajusta la cuerda y observa el período. La masa cambia la energía, no el ritmo.",
        "back_to_lab": "Volver al catálogo",
        "drag_hint": "Arrastra para orbitar · Haz scroll para acercar",
        "length_label": "Longitud de la cuerda",
        "length_value": "{{value}} m",
        "mass_label": "Masa del péndulo",
        "mass_value": "{{value}} kg",
        "period_label": "Período",
        "period_value": "{{value}} s",
        "total_energy_label": "Energía total",
        "energy_value": "{{value}} J",
        "potential_label": "Potencial",
        "kinetic_label": "Cinética",
        "speed_label": "Velocidad máxima",
        "speed_value": "{{value}} m/s",
        "mass_note": "El período depende solo de la longitud y la gravedad; una masa mayor lleva más energía pero oscila al mismo ritmo. El lanzamiento a 60° queda fuera de la aproximación de ángulo pequeño, así que la lectura es el período ideal."
      },
      "orbit_lab": {
        "title": "Caja de Arena de Órbitas Planetarias",
        "subtitle": "Coloca un planeta a cualquier radio y observa cómo la tercera ley de Kepler fija su año y su velocidad.",
        "back_to_lab": "Volver al catálogo",
        "drag_hint": "Arrastra el planeta para cambiar la órbita · Arrastra fuera para rotar",
        "radius_label": "Radio orbital",
        "radius_value": "{{value}} AU",
        "period_label": "Período orbital",
        "period_value": "{{value}} años",
        "speed_label": "Velocidad orbital",
        "speed_value": "{{value}} km/s",
        "drag_note": "Arrastra el planeta azul hacia dentro o hacia fuera. Una unidad astronómica es la distancia de la Tierra al Sol; los períodos suponen órbitas circulares alrededor de una estrella de masa solar."
      },
      "circuits_lab": {
        "title": "Mini Constructor de Circuitos",
        "subtitle": "Un bucle, una corriente: añade bombillas, sube el voltaje y observa cómo responde cada una.",
        "back_to_lab": "Volver al catálogo",
        "drag_hint": "Arrastra para orbitar · Haz scroll para acercar",
        "voltage_label": "Voltaje de la batería",
        "voltage_value": "{{value}} V",
        "bulbs_label": "Bombillas en serie",
        "switch_label": "Interruptor",
        "switch_on": "Cerrado",
        "switch_off": "Abierto",
        "current_label": "Corriente",
        "current_value": "{{value}} A",
        "power_label": "Potencia por bombilla",
        "power_value": "{{value}} W",
        "total_power_label": "Potencia total",
        "series_note": "En un circuito en serie la misma corriente recorre todos los elementos. Cada bombilla tiene 6 Ω, así que añadir bombillas aumenta la resistencia, reduce la corriente y atenúa todas."
      },
      "tectonics_lab": {
        "title": "Deslizador de Tectónica de Placas",
        "subtitle": "Elige un límite, fija una velocidad y avanza el tiempo geológico para ver formarse el relieve.",
        "back_to_lab": "Volver al catálogo",
        "drag_hint": "Arrastra para orbitar · Haz scroll para acercar",
        "boundary_label": "Tipo de límite",
        "divergent": "Divergente",
        "convergent": "Convergente",
        "transform": "Transformante",
        "divergent_desc": "Las placas se separan. El magma asciende por la grieta y forma una dorsal; el nuevo fondo oceánico se expande a ambos lados.",
        "convergent_desc": "Las placas se empujan. La más densa se hunde bajo la otra y levanta una cadena montañosa en el límite.",
        "transform_desc": "Las placas se deslizan una junto a otra. La falla acumula y libera esfuerzo en forma de terremotos.",
        "rate_label": "Velocidad relativa",
        "rate_value": "{{value}} cm/año",
        "time_label": "Tiempo transcurrido",
        "time_value": "{{value}} Ma",
        "displacement_label": "Desplazamiento de la placa",
        "displacement_value": "{{value}} km",
        "crust_age_label": "Edad del fondo oceánico",
        "age_value": "{{value}} Ma",
        "scale_note": "El movimiento es ilustrativo: una unidad de escena ≈ 400 km. Las placas reales se mueven a la velocidad de una uña, así que el control de tiempo comprime millones de años."
      },
      "charles_lab": {
        "title": "Pistón de la Ley de Charles",
        "subtitle": "Mantén la presión constante, calienta el gas y observa cómo el pistón sube en proporción a la temperatura absoluta.",
        "back_to_lab": "Volver al catálogo",
        "drag_hint": "Arrastra para orbitar · Haz scroll para acercar",
        "temperature_label": "Temperatura del gas",
        "temperature_value": "{{value}} °C",
        "volume_label": "Volumen del gas",
        "volume_value": "{{value}} mL",
        "kelvin_label": "Temperatura absoluta",
        "kelvin_value": "{{value}} K",
        "constant_label": "V / T",
        "constant_value": "{{value}} mL/K",
        "note": "A presión constante, V/T se mantiene fijo, así que el pistón sube al calentarse el gas. El control se detiene 50 °C por encima del cero absoluto, donde el volumen llegaría a cero."
      },
      "buoyancy_lab": {
        "title": "Flota o se hunde: laboratorio de flotación",
        "subtitle": "Ajusta la densidad del bloque y elige un fluido. El bloque flota cuando es menos denso que el fluido.",
        "back_to_lab": "Volver al catálogo",
        "drag_hint": "Arrastra para orbitar · Haz scroll para acercar",
        "density_label": "Densidad del bloque",
        "density_value": "{{value}} g/cm³",
        "fluid_label": "Fluido",
        "fluids": {
          "water": "Agua",
          "seawater": "Agua de mar",
          "oil": "Aceite",
          "alcohol": "Alcohol"
        },
        "weight_label": "Peso",
        "buoyant_label": "Empuje",
        "apparent_label": "Peso aparente",
        "force_value": "{{value}} N",
        "state_label": "Estado",
        "state_float": "Flota",
        "state_sink": "Se hunde",
        "state_neutral": "Suspendido",
        "note": "El volumen del bloque es 100 cm³ y g = 9.81 m/s². Un bloque que flota desplaza su propio peso; uno que se hunde desplaza todo su volumen."
      },
      "lens_lab": {
        "title": "Laboratorio de imágenes con lente convexa",
        "subtitle": "Mueve el objeto a través del foco y observa cómo la imagen real se convierte en virtual.",
        "back_to_lab": "Volver al catálogo",
        "drag_hint": "Diagrama fijo · usa los controles",
        "focal_label": "Distancia focal",
        "focal_value": "{{value}} cm",
        "object_label": "Distancia del objeto",
        "object_value": "{{value}} cm",
        "image_distance_label": "Distancia de la imagen",
        "image_distance_value": "{{value}} cm",
        "magnification_label": "Aumento",
        "magnification_value": "{{value}}×",
        "type_label": "Tipo de imagen",
        "type_real": "Real, invertida",
        "type_virtual": "Virtual, derecha",
        "type_none": "Sin imagen en el foco",
        "note": "Ecuación de la lente delgada: 1/f = 1/v + 1/u. Fuera del foco la imagen es real e invertida; dentro del foco es virtual, derecha y mayor."
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    detection: {
      // Prefer stored user preference (localStorage, cookie) and avoid automatic navigator detection
      // so the site falls back to English unless the user explicitly selects another language.
      order: ['localStorage', 'cookie', 'htmlTag', 'path', 'subdomain'],
      // Cache the user language in localStorage and cookie so it persists when the user chooses.
      caches: ['localStorage', 'cookie']
    },
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;

