import ListItem from './ListItem';

function List({wishList}) {
  return (
    <section id="center">
      <ul>
        {wishList.map((item) => <ListItem key={item.id} item={item} />)}
      </ul>
    </section>
  );
}

export default List;