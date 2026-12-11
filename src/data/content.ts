import raw from './portfolio.json';
export default raw as Omit<typeof raw,'logs'|'projects'> & {logs:{title:string;date:string;body:string;published:boolean}[];projects:(Omit<typeof raw.projects[number],'gallery'> & {gallery:string[]})[]};
