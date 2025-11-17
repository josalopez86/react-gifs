interface Props {
  searches: string[];
  onlabelClick: (term: string) =>void;
}
export const PreviousSerches = ({searches, onlabelClick}: Props) => {
  return (<div className='previous-searches'>
              <h2> Previous search</h2>
              <ul className='previous-searches-list'>
                {searches.map((search)=> <li key={search} onClick={()=> onlabelClick(search)}>{search}</li>)}
              </ul>
          </div>);
}

