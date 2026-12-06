
import { GraphQLClient, gql } from 'graphql-request';

const client = new GraphQLClient("http://localhost:9000/graphql");


export const getCompany = async (id) => {
    const query = gql`
        query CompanyById($id: ID!){
            company(id: $id){
                id,
                name,
                description
            }
        }
    `;
    const { company } = await client.request(query, { id });
    return company;
}

export const getJob = async (id) => {
    const query = gql`
    query JobyById($id: ID!){
        job(id: $id){
                id,
                title,
                date,
                company{
                    id,
                    name,
                    description
                }
        }
    }`;
    const { job } = await client.request(query, { id })
    return job;
};

export const getJobs = async () => {
    //creating query
    const query = gql`
            query {
                jobsFetch{
                id,
                title,
                date,
                company{
                    id,
                    name
                }
            }
            }
    `;
    //sending query and recieiving response
    const { jobsFetch } = await client.request(query);
    return jobsFetch;
};