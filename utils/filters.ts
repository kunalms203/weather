interface Ticket{
    ticket_id: string,
    formatedticket_id: string,
    assigned_user_id: string,
    landmark: string,
    created_date: string,
    status: string,
    username: string,
    image_url: string,
    latitude: string,
    longitude: string,
}

export const filterByStatus = (data: Ticket[], status: string | null) => {
    if (status === 'all') return data;
    const newData = data.filter(item => item.status === status);
    console.log(newData);
    return newData;
}

export const searchTickets = (data: Ticket[], query: string) => {
    if (!query) return data;
    const newData = data.filter(item => item.formatedticket_id.includes(query));
    console.log(newData);
    return newData;
}